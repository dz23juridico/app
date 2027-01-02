/* AP-19 · Busca local demonstrativa. Carregar antes do renderer.
 * Consultar DZGlobalSearchFidelity(route, state, {title, box, esc}).
 * Após renderizar, chamar bind(app, state, {navigate, refresh}).
 * Os exemplos são fixos. Não há acesso a arquivos, rede ou dados reais.
 */
(function (root) {
  "use strict";
  const examples = [
    ["Helena Duarte contra Loja Norte Eletro","caso/documentos",41,"Relatório de atendimento técnico","O aparelho apresenta o mesmo defeito do primeiro atendimento. Recomenda-se a troca do produto."],
    ["Helena Duarte contra Loja Norte Eletro","caso/documentos",29,"Protocolo de atendimento","A cliente comunicou o defeito dentro de trinta dias."],
    ["Helena Duarte contra Loja Norte Eletro","caso/documentos",124,"Contestação","O defeito decorre de mau uso pela consumidora, que instalou o aparelho sem técnico."],
    ["Carlos Mota contra Banco Exemplo","outro/1",18,"Contrato","O contrato descreve as condições do financiamento."],
    ["Rita Campos contra Viação Exemplo","outro/3",7,"Reclamação","A passageira relatou defeito no serviço de transporte."],
    ["Ana Exemplo contra Fábrica Exemplo","outro/7",12,"Cartões de ponto","Os registros mostram a jornada de trabalho."]
  ];
  const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR");
  const bound = new WeakMap();
  function matches(query) {
    const q = normalize(query).trim();
    if (!q) return [];
    return examples.map((entry,index)=>({entry,index})).filter(({entry})=>
      normalize([entry[0],entry[3],entry[4]].join(" ")).includes(q));
  }
  function model(state) {
    return state.globalSearchDemo || {query:"defeito", selected:null};
  }
  function results(s, esc) {
    const found = matches(s.query);
    const selected = Number.isInteger(s.selected) && found.some(x=>x.index===s.selected) ? examples[s.selected] : null;
    if (selected) {
      return '<section aria-label="Página do documento"><h3>'+esc(selected[3])+' · fl. '+selected[2]+'</h3>'+
        '<p>'+esc(selected[0])+'</p><p>'+esc(selected[4])+'</p>'+
        '<button type="button" class="btn-secondary" data-gs-action="back">Voltar aos resultados</button> '+
        '<button type="button" class="btn-secondary" data-gs-action="case">Abrir caso</button></section>';
    }
    if (!String(s.query).trim()) return '<p role="status">Digite o que deseja procurar nos documentos.</p>';
    if (!found.length) return '<p role="status">Nada encontrado. Casos em segredo só aparecem para quem tem acesso.</p>';
    return '<p role="status">'+found.length+' resultado(s) nos exemplos disponíveis.</p>'+
      found.map(({entry,index})=>'<article class="item"><div><strong>'+esc(entry[3])+'</strong><p>'+
        esc(entry[0])+' · fl. '+entry[2]+'</p><p>'+esc(entry[4])+'</p></div>'+
        '<button type="button" class="btn-secondary" data-gs-open="'+index+'" aria-label="'+
        esc("Abrir folha "+entry[2]+" de "+entry[0])+'">Abrir na página</button></article>').join("");
  }
  function view(route,state,h) {
    if (route !== "busca") return null;
    const s = model(state), e = h.esc;
    return '<section data-global-search-view>'+h.title("Busca em todos os casos","Procura no texto dos documentos e abre na página.")+
      '<label class="field"><span>O que procurar</span><input type="search" data-gs-query value="'+e(s.query)+'"></label>'+
      '<section class="card" data-gs-results aria-label="Resultados da busca">'+results(s,e)+'</section></section>';
  }
  view.bind = function(container,state,{navigate,refresh}) {
    if (bound.has(container)) { bound.set(container,{state,navigate,refresh}); return; }
    bound.set(container,{state,navigate,refresh});
    container.addEventListener("input",event=>{
      const input = event.target.closest?.("[data-gs-query]");
      if (!input || !container.contains(input)) return;
      const ctx = bound.get(container);
      ctx.state.globalSearchDemo = {query:input.value,selected:null};
      const area = input.closest("[data-global-search-view]").querySelector("[data-gs-results]");
      const escape = value=>String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
      area.innerHTML = results(ctx.state.globalSearchDemo,escape);
    });
    container.addEventListener("click",event=>{
      const button = event.target.closest?.("[data-gs-open], [data-gs-action]");
      if (!button?.closest("[data-global-search-view]") || !container.contains(button)) return;
      event.preventDefault(); event.stopPropagation();
      const ctx = bound.get(container), s = model(ctx.state);
      if (button.dataset.gsOpen !== undefined) {
        const index = Number(button.dataset.gsOpen);
        if (!matches(s.query).some(x=>x.index===index)) return;
        ctx.state.globalSearchDemo = {...s,selected:index};
      } else if (button.dataset.gsAction === "back") {
        ctx.state.globalSearchDemo = {...s,selected:null};
      } else if (button.dataset.gsAction === "case") {
        if (!Number.isInteger(s.selected) || !matches(s.query).some(x=>x.index===s.selected)) return;
        ctx.navigate(examples[s.selected][1]); return;
      } else return;
      ctx.refresh();
      const target = container.querySelector(ctx.state.globalSearchDemo.selected === null ? "[data-gs-query]" : "[data-gs-results] h3");
      if (target) { if (target.tagName === "H3") target.tabIndex = -1; target.focus(); }
    });
  };
  if (typeof module !== "undefined" && module.exports) module.exports = view;
  root.DZGlobalSearchFidelity = view;
})(typeof window !== "undefined" ? window : globalThis);
