/* AP-19-REV-05. Fichas e inventários fictícios dos casos fora de Helena.
 * Consultar antes das telas de caso compartilhadas. Não altera o estado.
 */
(function (root) {
  "use strict";
  const examples = [
    ["carlos","Carlos Mota contra Banco Exemplo","Bancário","Um arquivo não abriu","9 dias","1.204 de 1.236",[["Contrato","Lido"],["Extratos","32 páginas não abriram"]]],
    ["vila","Associação Vila Clara contra Operadora Exemplo","Saúde suplementar","Lendo os autos","Sem prazo","6.310 de 18.930",[["Laudo","Lido, com 4 pontos para olhar"],["Prontuários","Em leitura"]]],
    ["rita","Rita Campos contra Viação Exemplo","Consumidor","Confirmar o prazo","6 dias","96 de 96",[["Bilhete","Lido"],["Reclamação","Lida"]]],
    ["pedro","Pedro Alves contra Loja Exemplo","Consumidor","Recurso inominado","2 dias","188 de 188",[["Sentença","Lida"],["Recurso","Pronto para aprovar"]]],
    ["lucia","Lúcia Nunes contra Móveis Exemplo","Consumidor","Preparar a audiência","24/03","142 de 142",[["Ordem de serviço","Lida"],["Fotos","Lidas"]]],
    ["penal","Ação penal de exemplo, briga em um bar","Penal","Preparar o júri","14 dias","2.480 de 2.480",[["Pronúncia","Lida"],["Laudo de lesões","Lido"],["Foto do local","Juntada fora do prazo da lei"]]],
    ["ana","Ana Exemplo contra Fábrica Exemplo","Trabalhista","Audiência","18/03","530 de 530",[["Cartões de ponto","Lidos"],["Laudo de ruído","Lido"]]],
    ["jose","José Exemplo contra o órgão previdenciário","Previdenciário","Enviar quesitos","5 dias","812 de 812",[["Carteiras de trabalho","Lidas"],["Notas de produtor","Lidas"]]],
    ["mercado","Mercado Exemplo contra o Fisco estadual","Tributário","Achar comprovante","12 dias","1.940 de 1.940",[["Auto de infração","Lido"],["Comprovantes","Falta um mês"]]]
  ];
  // Sessões e áreas seguem a ordem dos exemplos na prévia oficial.
  const sessions = ["tv06","tv17","tv02","tv14","tv01","tv05","tv07","tv09","tv08"];
  function resolve(route, state) {
    if (/^outro\/[1-9]$/.test(route)) {
      const x = examples[Number(route.split("/")[1])-1];
      return x ? {id:x[0], name:x[1], area:x[2], next:x[3], deadline:x[4], pages:x[5], docs:x[6]} : null;
    }
    if (!["caso/inventario","caso/capa"].includes(route)) return null;
    const x = examples.find(e=>e[0]===state.caseId);
    if (x) return {id:x[0], name:x[1], area:x[2], next:x[3], deadline:x[4], pages:x[5], docs:x[6]};
    const c = (Array.isArray(state.createdCases) ? state.createdCases : []).find(v=>v && v.id===state.caseId && /^novo-\d+$/.test(v.id) && Array.isArray(v.row));
    if (!c) return null;
    return {id:c.id,name:c.row[0],area:c.row[1],next:c.row[2],deadline:c.row[3],pages:"0 de 0",docs:(Array.isArray(c.files)?c.files:[]).map(f=>[f.name,f.paused?"Pausado (simulado)":"Selecionado (simulado)"]),location:c.tramitacao};
  }
  function view(route, state, h) {
    const c = resolve(route,state);
    if (!c) return null;
    const {title,box,table,go,esc} = h;
    const nav = '<div class="actions">'+go("caso/inventario","Inventário","btn-secondary")+
      go("caso/capa","Capa do processo","btn-secondary")+
      go("caso/tribunal","Tribunal Virtual","btn-secondary")+go("caso/sofia","Sofia","btn-secondary")+'</div>';
    if (route === "caso/inventario") {
      const rows = c.docs.map(([name,status])=>[esc(name),esc(status)]);
      return title("Inventário",String(c.name))+
        box("Páginas lidas",'<p>'+esc(c.pages)+'</p>')+
        box("O que chegou",rows.length ? table(["Documento","Situação"],rows) :
          '<p role="status">Nenhum documento recebido neste caso.</p>')+
        box("O que falta e o que está repetido",
          c.id==="mercado" ? '<p>Falta um mês de comprovantes.</p>' :
          '<p>Nenhuma repetição ou ausência identificada nesta prévia.</p>')+
        (c.id==="carlos" ? '<p role="status">Confira as 32 páginas que não abriram.</p>' : '')+nav;
    }
    if (route === "caso/capa") {
      return title("Capa do processo",String(c.name))+
        box("Dados do caso",table(["Campo","Informação"],[
          ["Caso",esc(c.name)],["Área",esc(c.area)],["Onde tramita",esc(c.location || "Não informado")],
          ["Próximo passo",esc(c.next)],["Prazo",esc(c.deadline)]
        ]))+nav;
    }
    const index = examples.findIndex(e=>e[0]===c.id);
    const area = root.DZTribunalViews?.routes?.find(([r,t])=>r.startsWith("area/") && t===c.area);
    const shortcuts = index >= 0 ?
      go("sessao/"+sessions[index],"Abrir a sessão simulada","btn-primary")+
      go("caso/tribunal","Tribunal Virtual","btn-secondary")+
      go("caso/sofia","Perguntar à Sofia","btn-secondary")+
      (area ? go(area[0],"Ver a área","btn-secondary") : "")+
      (c.id==="pedro" ? go("escritorio/recursos","Ver o recurso","btn-secondary") : "") : "";
    return title(String(c.name),String(c.area)+". "+String(c.pages)+" páginas lidas.")+
      '<div class="g2">'+box("Documentos",table(["Documento","Situação"],c.docs.map(([n,s])=>[esc(n),esc(s)])))+
      box("Próximo passo",'<div class="item"><div><strong>'+esc(c.next)+'</strong><p>'+esc(c.deadline)+'</p></div></div>'+
        '<div class="actions">'+shortcuts+'</div>')+'</div>'+
      (index < 0 ? nav : "")+
      '<p>O caso de Helena Duarte mostra as demais telas da demonstração.</p>'+
      '<button type="button" class="btn-secondary" data-case="helena">Abrir o caso de Helena</button>';
  }
  if (typeof module !== "undefined" && module.exports) module.exports = view;
  root.DZOtherCaseFidelity = view;
})(typeof window !== "undefined" ? window : globalThis);
