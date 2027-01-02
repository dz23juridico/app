/* AP-19k. Análise fictícia da prévia. Carregar antes do renderer.
 * Consultar DZCaseAnalysisFidelity(route, state, helpers) antes de DZCaseViews.
 * bind é opcional e pode ser chamado após renderizar. Não acessa rede ou arquivos.
 */
(function (root) {
  "use strict";
  const routes = new Set(["caso/provas", "caso/angulos", "caso/contestado",
    "caso/nulidades", "caso/prescricao", "caso/documental"]);
  const bound = new WeakMap();
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
  const decisions = {
    nu1: ["Investigar", "Em investigação"],
    nu2: ["Investigar", "Em investigação"],
    nu3: ["Descartar", "Descartado"],
    p1: ["Confirmar", "Confirmado"],
    p2: ["Confirmar", "Confirmado"]
  };
  function model(state) {
    const s = state.caseViews || (state.caseViews = root.DZCaseViews?.initial() || {});
    if (!s.decisoes || typeof s.decisoes !== "object" || Array.isArray(s.decisoes)) s.decisoes = {};
    return s;
  }
  function reduce(state, action) {
    const match = /^analise:(nu[123]|p[12])$/.exec(String(action));
    if (!match) return false;
    const s = model(state), key = match[1];
    if (s.decisoes[key]) return false;
    s.decisoes[key] = decisions[key][1];
    return true;
  }
  function render(route, state, h) {
    if (!routes.has(route)) return null;
    const s = model(state), e = escape;
    const badge = (text, kind) => {
      const symbol = {success:"&#10003;", warning:"&#9888;", error:"&#33;", info:"&#8226;"}[kind] || "&#8226;";
      return '<span class="status-badge '+kind+'"><span aria-hidden="true">'+symbol+'</span> '+e(text)+'</span>';
    };
    const item = (name, text) => '<div class="case-item"><strong>'+e(name)+'</strong><div>'+e(text)+'</div></div>';
    const notice = text => '<p class="lead" role="note">'+e(text)+'</p>';
    const decision = key => s.decisoes[key] ? badge(s.decisoes[key], "success") :
      '<button type="button" class="btn-secondary" data-analysis-action="analise:'+key+'">'+e(decisions[key][0])+'</button>';
    const p = n => h.page(n);
    let body;
    switch (route) {
      case "caso/provas":
        body = h.title("Matriz de provas") + h.table(["O que se afirma","Quem afirma","Páginas","Situação","Por quê"], [
          ["<strong>O refrigerador nunca funcionou bem</strong>","Autora",p(38)+" "+p(41),badge("Com documento","success"),"Dois relatórios técnicos"],
          ["<strong>A loja foi avisada em 30 dias</strong>","Autora",p(29),badge("Com documento","success"),"Protocolo da central"],
          ["<strong>Houve perda de alimentos</strong>","Autora",p(57),badge("Só alegado","warning"),"Fotos sem data nem nota"],
          ["<strong>O defeito veio de mau uso</strong>","Loja",p(124)+" "+p(41),badge("Contraditório","error"),"O técnico da loja diz o contrário"],
          ["<strong>A parcela foi cobrada após cancelar</strong>","Autora",p(103),badge("Conferir","warning"),"Página difícil de ler"]
        ]); break;
      case "caso/angulos":
        body = h.title("Ângulos do caso", "", h.go("caso/debate","Levar ao debate","btn-primary")) +
          notice("As visões são simuladas para preparar você. O programa não prevê o que o juiz vai decidir.") +
          h.table(["Ponto","Advogado da cliente","Advogado da loja","Visão do juiz (simulada)","Auditor técnico"], [
            ["Defeito","Dois relatórios iguais "+p(38)+" "+p(41),"Insiste em mau uso "+p(124),"Quer saber se cabe perícia","A loja não juntou laudo"],
            ["Prazo de 30 dias","Passou sem solução "+p(29),"Dirá que o conserto foi recusado","Confere o primeiro aviso","As datas batem"],
            ["Dano moral","Criança em casa "+p(12),"Mero aborrecimento","Procura o que passou do comum","Falta comprovar"]
          ]) + h.box("O que a cliente quer", "<p>Receber o dinheiro de volta e encerrar o caso logo. Aceita acordo que devolva o valor inteiro.</p>"); break;
      case "caso/contestado":
        body = h.title("O que foi e o que não foi contestado","Comparação entre a petição inicial e a contestação.") +
          h.table(["Afirmação da autora","Resposta da loja","Resultado"], [
            ["Comprou o refrigerador "+p(23),"Não respondeu",badge("Não contestado","success")],
            ["Dois consertos sem solução "+p(38),"Admite as visitas "+p(124),badge("Admitido em parte","info")],
            ["Defeito de fábrica","Diz que foi mau uso "+p(124),badge("Contestado","error")],
            ["Perda de alimentos "+p(57),"Diz que não há prova",badge("Contestado","error")]
          ]) + notice("Falta de resposta nem sempre faz o fato valer como verdadeiro. O advogado confere as exceções."); break;
      case "caso/nulidades":
        body = h.title("Radar de nulidades","Pontos a investigar. O programa nunca afirma que algo é nulo.") +
          h.table(["Ponto","Por que olhar","Página","Decisão"], [
            ["Intimação em nome de outro advogado","Havia pedido de intimação exclusiva",p(391),decision("nu1")],
            ["Prova pedida e não examinada","A perícia simples não foi comentada",p(391),decision("nu2")],
            ["Documento novo sem prazo para resposta","Verificar se houve intimação",p(103),decision("nu3")]
          ]); break;
      case "caso/prescricao":
        body = h.title("Prescrição e decadência","A conta usa regra fixa. O advogado confirma.") +
          h.table(["Pedido","Começa em","Prazo","O que interfere","Situação"], [
            ["Reclamar do defeito","Entrega ou descoberta do defeito","Regra do CDC, art. 26","Reclamação à loja "+p(29),decision("p1")],
            ["Indenização pelo dano","Conhecimento do dano e de quem causou","5 anos, CDC, art. 27","Nada registrado",decision("p2")]
          ]) + notice("Se faltar a data de início, o programa não calcula e avisa."); break;
      case "caso/documental":
        body = h.title("Análise e impugnação de laudo","Este caso não tem laudo. Veja o exemplo com laudo no caso de saúde.") +
          h.go("sessao/tv17","Abrir a análise de laudo","btn-primary") +
          h.box("O que o programa procura", ["Quesito sem resposta","Data, unidade ou amostra que não bate",
            "Método não informado","Conclusão que vai além do exame"].map(t => item(t,"")).join("")); break;
    }
    return '<section data-analysis-view="'+route+'">'+body+'<p data-analysis-status role="status" aria-live="polite"></p></section>';
  }
  render.reduce = reduce;
  render.routes = Array.from(routes);
  render.bind = function (container, state, helpers) {
    if (bound.has(container)) { bound.set(container, {state, helpers}); return; }
    bound.set(container, {state, helpers});
    container.addEventListener("click", event => {
      const button = event.target.closest?.("[data-analysis-action]");
      const section = button?.closest("[data-analysis-view]");
      if (!section || !container.contains(section)) return;
      event.preventDefault(); event.stopPropagation();
      const ctx = bound.get(container), key = button.dataset.analysisAction;
      if (!reduce(ctx.state, key)) return;
      const template = container.ownerDocument.createElement("template");
      template.innerHTML = render(section.dataset.analysisView, ctx.state, ctx.helpers);
      const next = template.content.firstElementChild;
      section.replaceWith(next);
      const status = next.querySelector("[data-analysis-status]");
      if (status) status.textContent = "Decis\u00e3o registrada: " + decisions[key.slice(8)][1] + ".";
      const target = next.querySelector("[data-analysis-action]") || next.querySelector("h1");
      if (target) { if (target.tagName !== "BUTTON") target.tabIndex = -1; target.focus(); }
    });
  };
  root.DZCaseAnalysisFidelity = render;
  if (typeof module !== "undefined" && module.exports) module.exports = render;
})(typeof window !== "undefined" ? window : globalThis);
