/* AP-19l. Prévia local de primeiro uso. O programa continua abrindo na Sofia.
 * Carregue antes do renderer e consulte DZSetupFidelity(route, state, helpers).
 * Retorna null para rotas externas à fatia. bind(root, state, { refresh, navigate })
 * é opcional. refresh renderiza sincronamente. navigate(route), se fornecido,
 * recebe uma rota local permitida. Sem navigate, data-route segue ao roteador
 * do programa. Nenhuma ação ativa o programa ou conecta serviços reais.
 */
(function (root) {
  "use strict";
  const steps = ["Escolher como usar", "Conferir o computador", "Criar o administrador",
    "Guardar as duas chaves", "Ligar e testar a IA", "Tudo pronto"];
  const notices = [
    ["Sem internet", "Você pode continuar lendo, escrevendo e aprovando. A IA conectada volta quando houver conexão.", "Trabalhar sem internet", "offline"],
    ["A IA está fora do ar", "Nada foi cobrado. Você pode escolher outra IA para esta tarefa.", "Escolher outra IA", "ia"],
    ["Limite de gasto atingido", "A Sofia parou. O que já foi feito está guardado.", "Rever o limite", "limite"],
    ["Arquivo não abre", "Uma página de exemplo está danificada. Confira o restante antes de enviar novamente.", "Enviar de novo", "arquivo"],
    ["Sem permissão", "Este caso está em segredo. Peça acesso ao responsável.", "Pedir acesso", "acesso"],
    ["Lista vazia", "Você ainda não tem casos. Comece pelo primeiro.", "Abrir caso novo", "novo"]
  ];
  function memory(state) {
    if (!state.setupFidelity) state.setupFidelity = {
      step: 0, mode: "local", checked: {}, message: "", notice: "", provider: "local", activated: false
    };
    return state.setupFidelity;
  }
  function reduce(state, action, value) {
    const m = memory(state);
    if (typeof action !== "string" ||
      !(["ativar-exemplo","mode","provider","maquina","administrador","acesso","copia","ia","voltar","continuar"].includes(action) ||
        notices.some(n => action === "aviso:"+n[3]))) return m;
    m.message = "";
    if (action === "ativar-exemplo") {
      m.activated = true;
      m.message = "Ativação simulada. A preparação pode continuar sem internet.";
    } else if (action === "mode" && ["local", "servidor"].includes(value)) {
      m.mode = value;
      if (value === "servidor") m.message = "Abra Conectar para configurar o servidor do escritório.";
    } else if (action === "provider" && ["local", "conta", "chave"].includes(value)) {
      m.provider = value;
      delete m.checked.ia;
    } else if (["maquina", "administrador", "acesso", "copia", "ia"].includes(action)) {
      m.checked[action] = true;
    } else if (action === "voltar") {
      m.step = Math.max(0, m.step - 1);
    } else if (action === "continuar") {
      const required = [null, ["maquina"], ["administrador"], ["acesso", "copia"], ["ia"]][m.step];
      if (m.step === 0 && m.mode !== "local") m.message = "Abra Conectar ou escolha só neste computador para continuar.";
      else if (required && !required.every(key => m.checked[key])) m.message = "Conclua as conferências desta etapa para continuar.";
      else if (m.step < steps.length - 1) m.step++;
    } else if (action.startsWith("aviso:")) {
      const key = action.slice(6);
      if (notices.some(n => n[3] === key)) {
        m.notice = key;
        m.message = "Ação de exemplo registrada na memória. Nenhum serviço foi acessado.";
      }
    }
    return m;
  }
  function view(route, state, helpers) {
    if (!["ativar", "comeco", "avisos"].includes(route)) return null;
    const m = memory(state), E = helpers.esc;
    const button = (key, label, done = false) => '<button type="button" class="btn-secondary" data-dz-setup-action="'+E(key)+'" '+(done ? "disabled" : "")+'>'+E(done ? "Conferido" : label)+'</button>';
    const row = (label, desc, control = "") => '<div class="item"><div><strong>'+E(label)+'</strong><p>'+E(desc)+'</p></div>'+control+'</div>';
    const box = content => '<section class="card">'+content+'</section>';
    const status = '<p data-dz-setup-status role="status" aria-live="polite" aria-atomic="true" tabindex="-1">'+E(m.message)+'</p>';
    const warning = '<p class="info-panel">Simulação local. Nenhuma chave, senha ou dado real deve ser informado. Nenhum serviço é acessado.</p>';
    if (route === "ativar") return '<section data-dz-setup-view="ativar">'+helpers.title(m.activated ? "Programa ativado" : "Bem-vindo", "Ativação gratuita no computador.")+warning+
      (m.activated ? box(row("Ativação de exemplo","Não vence nesta simulação.")+
        helpers.go("comeco","Continuar a preparação","btn-primary")+helpers.go("inicio","Abrir Sofia","btn-secondary")) :
        box(row("Chave de ativação","Use a chave fictícia da prévia.",button("ativar-exemplo","Simular ativação"))))+
      '<p>Você pode abrir a Sofia sem concluir esta preparação.</p>'+status+'</section>';
    if (route === "avisos") return '<section data-dz-setup-view="avisos">'+helpers.title("Quando algo dá errado", "O programa explica o problema e o próximo passo.")+warning+
      notices.map(([label, desc, caption, key]) => box('<h2>'+E(label)+'</h2><p>'+E(desc)+'</p><div class="actions">'+
        (key === "novo" ? helpers.go("novo", caption, "btn-secondary") :
        key === "ia" ? helpers.go("config/ia", caption, "btn-secondary") :
        key === "limite" ? helpers.go("config/modelos", caption, "btn-secondary") :
        button("aviso:"+key, caption))+'</div>')).join("")+status+'</section>';
    let body = "";
    if (m.step === 0) {
      body = '<fieldset><legend>Como você quer usar o programa?</legend>'+
        [["local","Só neste computador","Para quem trabalha sozinho ou em equipe pequena. Não precisa de servidor."],["servidor","Servidor do escritório","Para escritório grande: todos entram no mesmo servidor, que o próprio escritório administra."]].map(([key,label,desc]) =>
          '<label class="setup-choice"><span><strong>'+E(label)+'</strong><small>'+E(desc)+'</small></span><input type="radio" name="dz-setup-mode" data-dz-setup-field="mode" value="'+key+'" '+(m.mode===key?"checked":"")+'></label>').join("")+'</fieldset>'+(m.mode==="servidor" ? helpers.go("config/servidor","Conectar","btn-secondary") : "");
    } else if (m.step === 1) {
      const badge = (label, kind) => '<span class="status-badge '+kind+'">'+E(label)+'</span>';
      body = box(row("Windows 11","",badge("Pronto","success"))+row("Memória de 16 GB","",badge("Pronto","success"))+
        row("Disco com 212 GB livres","",badge("Pronto","success"))+row("IA dentro do computador","Precisa de placa de vídeo mais forte",badge("Não recomendado","warning"))+
        row("Conferência","Confira os dados de exemplo.",button("maquina","Conferir exemplo",m.checked.maquina)));
    } else if (m.step === 2) {
      body = box(row("Nome e OAB","Marina Reis, OAB/UF 000.000")+
        row("Senha","Crie uma senha apenas no programa real.")+
        row("Segundo fator","Aplicativo no celular",button("administrador","Conferir código",m.checked.administrador)));
    } else if (m.step === 3) {
      body = box(row("Chave de acesso","Recuperação se perder a senha.",button("acesso","Já imprimi",m.checked.acesso))+
        row("Chave da cópia de segurança","Para abrir uma cópia em outro computador.",button("copia","Já imprimi",m.checked.copia)));
    } else if (m.step === 4) {
      body = box(helpers.go("config/ia","Ver opções","btn-secondary")+'<label class="field">Forma de usar a IA<select name="dz-setup-provider" data-dz-setup-field="provider">'+
        [["local","Modelo neste computador"],["conta","Conta autorizada"],["chave","Chave de API"]].map(([v,t])=>'<option value="'+v+'" '+(m.provider===v?"selected":"")+'>'+t+'</option>').join("")+
        '</select></label>'+row("Pergunta de teste","A resposta de exemplo deve indicar a página de origem.",button("ia","Testar exemplo",m.checked.ia))+
        (m.checked.ia ? '<p>Resposta de exemplo · fls. 41. Nenhuma IA foi chamada.</p>' : ""));
    } else {
      body = box('<p>Primeiro uso simulado concluído. Você pode abrir a Sofia ou iniciar um caso.</p>'+
        helpers.go("novo","Abrir caso novo","btn-primary")+helpers.go("caso/documentos","Ver o exemplo","btn-secondary"));
    }
    return '<section data-dz-setup-view="'+E(route)+'"><ol class="setup-steps">'+steps.map((s,i)=>
      '<li '+(i===m.step?'aria-current="step"':"")+'><b>'+(i+1)+'</b> '+E(s)+'</li>').join("")+'</ol>'+
      helpers.title(steps[m.step],"Guia do primeiro uso") + warning + body +
      '<div class="actions">'+(m.step ? button("voltar","Voltar") : "")+
      (m.step<steps.length-1 ? button("continuar","Continuar") : "")+'</div>'+status+'</section>';
  }
  function bind(element, state, options = {}) {
    const click = event => {
      const link = event.target.closest("[data-route]");
      if (link && element.contains(link) && link.closest("[data-dz-setup-view]") && options.navigate) {
        const destination = link.dataset.route;
        if (["config/servidor","config/ia","config/modelos","novo","caso/documentos","inicio","comeco"].includes(destination)) {
          event.preventDefault();
          event.stopPropagation();
          options.navigate(destination);
        }
        return;
      }
      const button = event.target.closest("[data-dz-setup-action]");
      if (!button || !element.contains(button)) return;
      event.preventDefault();
      event.stopPropagation();
      const previousStep = memory(state).step;
      reduce(state, button.dataset.dzSetupAction);
      options.refresh?.();
      if (memory(state).step !== previousStep) {
        const heading = element.querySelector?.('[data-dz-setup-view] h1');
        if (heading) {
          heading.tabIndex = -1;
          heading.focus();
        }
      } else if (button.dataset.dzSetupAction === "continuar" && memory(state).message) {
        element.querySelector?.('[data-dz-setup-status]')?.focus();
      } else if (["maquina","administrador","acesso","copia","ia"].includes(button.dataset.dzSetupAction)) {
        const next = element.querySelector?.('[data-dz-setup-view] [data-dz-setup-action]:not(:disabled):not([data-dz-setup-action="voltar"])');
        next?.focus();
      }
    };
    const change = event => {
      const key = event.target.dataset.dzSetupField;
      if (!["mode","provider"].includes(key)) return;
      reduce(state, key, event.target.value);
      options.refresh?.();
    };
    element.addEventListener("click", click, true);
    element.addEventListener("change", change);
    return () => {
      element.removeEventListener("click", click, true);
      element.removeEventListener("change", change);
    };
  }
  view.reduce = reduce;
  view.bind = bind;
  root.DZSetupFidelity = view;
})(window);
