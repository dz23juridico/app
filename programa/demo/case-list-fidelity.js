/* AP-19j. Telas de casos da demonstração, com dados exclusivamente fictícios.
 * Carregar antes do renderer. Consultar a função antes das telas antigas.
 * O renderer continua responsável por data-route, data-case, data-filter,
 * data-action e pela criação do caso. bind é opcional para sincronizar o formulário.
 */
(function (root) {
  "use strict";
  // A folha é exclusiva destas telas e respeita a política de estilos locais.
  if (typeof document !== "undefined" && document.currentScript?.src) {
    const sheet = document.createElement("link");
    sheet.rel = "stylesheet";
    sheet.href = new URL("case-list-fidelity.css", document.currentScript.src).href;
    document.head.appendChild(sheet);
  }
  const examples = [
    ["helena","Helena Duarte contra Loja Norte Eletro","Consumidor","Escolher os pedidos","2 dias","412 de 412","Meus",""],
    ["carlos","Carlos Mota contra Banco Exemplo","Bancário","Um arquivo não abriu","9 dias","1.204 de 1.236","Meus","error"],
    ["vila","Associação Vila Clara contra Operadora Exemplo","Saúde suplementar","Lendo os autos","Sem prazo","6.310 de 18.930","Lendo os autos","info"],
    ["rita","Rita Campos contra Viação Exemplo","Consumidor","Confirmar o prazo","6 dias","96 de 96","Meus","warning"],
    ["pedro","Pedro Alves contra Loja Exemplo","Consumidor","Recurso inominado","2 dias","188 de 188","Com prazo","warning"],
    ["lucia","Lúcia Nunes contra Móveis Exemplo","Consumidor","Preparar a audiência","24/03","142 de 142","Com prazo","neutral"],
    ["penal","Ação penal de exemplo, briga em um bar","Penal","Preparar o júri","14 dias","2.480 de 2.480","Com prazo","warning"],
    ["ana","Ana Exemplo contra Fábrica Exemplo","Trabalhista","Audiência","18/03","530 de 530","Meus","neutral"],
    ["jose","José Exemplo contra o órgão previdenciário","Previdenciário","Enviar quesitos","5 dias","812 de 812","Com prazo","warning"],
    ["mercado","Mercado Exemplo contra o Fisco estadual","Tributário","Achar comprovante","12 dias","1.940 de 1.940","Com prazo","warning"]
  ];
  const owners = {
    helena:"Marina Reis", carlos:"Marina Reis", vila:"Rafael Lima",
    rita:"Marina Reis", pedro:"Rafael Lima", lucia:"Marina Reis",
    penal:"Rafael Lima", ana:"Marina Reis", jose:"Rafael Lima", mercado:"Rafael Lima"
  };
  const details = [
    ["tv06",[["Contrato","Lido"],["Extratos","32 páginas não abriram"]]],
    ["tv17",[["Laudo","Lido, com 4 pontos para olhar"],["Prontuários","Em leitura"]]],
    ["tv02",[["Bilhete","Lido"],["Reclamação","Lida"]]],
    ["tv14",[["Sentença","Lida"],["Recurso","Pronto para aprovar"]]],
    ["tv01",[["Ordem de serviço","Lida"],["Fotos","Lidas"]]],
    ["tv05",[["Pronúncia","Lida"],["Laudo de lesões","Lido"],["Foto do local","Juntada fora do prazo da lei"]]],
    ["tv07",[["Cartões de ponto","Lidos"],["Laudo de ruído","Lido"]]],
    ["tv09",[["Carteiras de trabalho","Lidas"],["Notas de produtor","Lidas"]]],
    ["tv08",[["Auto de infração","Lido"],["Comprovantes","Falta um mês"]]]
  ];
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
  const field = (label, control) => '<label class="field"><span>'+escape(label)+'</span>'+control+'</label>';
  function fileList(files) {
    if (!files.length) return '<p role="status">Nenhum arquivo selecionado.</p>';
    return files.map(file => '<div class="item"><div><strong>'+escape(file.name)+'</strong><p role="status">'+
      (file.paused ? 'Simulação pausada' : 'Selecionado · simulação em andamento')+'</p></div><div class="actions">'+
      '<button type="button" class="btn-secondary" data-case-file-toggle="'+file.id+'">'+
      (file.paused ? 'Retomar simulação' : 'Pausar simulação')+'</button>'+
      '<button type="button" class="btn-secondary" data-case-file-remove="'+file.id+'">Remover</button></div></div>').join("");
  }
  function selectedFiles(state) {
    if (!state.draft) state.draft = {};
    if (!Array.isArray(state.draft.localFiles)) state.draft.localFiles = [];
    return state.draft.localFiles;
  }
  function rowsFor(state) {
    return [...examples, ...(Array.isArray(state.createdCases) ? state.createdCases : [])
      .filter(c => c && Array.isArray(c.row)).map(c => [c.id,...c.row,""])];
  }
  function matches(row, filter) {
    if (filter === "Encerrados") return row[6] === "Encerrados";
    if (!filter || filter === "Todos") return true;
    if (row[6] === "Encerrados") return false;
    return row[6] === filter ||
      ((filter === "Com prazo" || filter === "Com prazo na semana") && hasDeadline(row[4]));
  }
  function hasDeadline(value) {
    return typeof value === "string" && value.trim() !== "" && value.trim().toLowerCase() !== "sem prazo";
  }
  const driveExamples = [
    ["Provas da cliente.pdf","4 páginas"],
    ["Conversas com a loja.pdf","12 páginas"]
  ];
  function drivePicker(open) {
    if (!open) return "";
    return '<section class="card" aria-label="Google Drive simulado"><h3>Google Drive</h3>'+
      '<p>O programa só enxerga o que você escolher aqui. Seleção simulada, sem conexão.</p>'+
      driveExamples.map(([name,pages],index)=>'<div class="item"><div><strong>'+escape(name)+'</strong><p>'+escape(pages)+'</p></div>'+
        '<button type="button" class="btn-secondary" data-case-drive-pick="'+index+'">Trazer</button></div>').join("")+
      '<button type="button" class="btn-secondary" data-case-drive-close>Fechar</button></section>';
  }
  function view(route, state, h) {
    if (route !== "casos" && route !== "novo" && !/^outro\/[1-9]$/.test(route)) return null;
    const {title,box,table,go,act,esc} = h;
    if (route === "casos") {
      const rows = rowsFor(state).filter(row => matches(row,state.filter));
      return title("Casos","Nomes e números inventados.",'<button type="button" class="btn-primary" data-route="novo">＋ Novo caso</button>')+
        '<div class="suggestions filters" aria-label="Filtrar casos">'+
        ["Todos","Meus","Com prazo","Lendo os autos", ...(rowsFor(state).some(r=>r[6]==="Encerrados") || state.filter==="Encerrados" ? ["Encerrados"] : [])].map(f =>
          '<button type="button" class="suggestion" data-filter="'+escape(f)+'" aria-pressed="'+
          ((state.filter || "Todos")===f)+'">'+escape(f)+'</button>').join("")+'</div>'+
        (rows.length ? table(["Caso","Área","Próximo passo","Prazo","Páginas lidas"],rows.map(r => [
          '<button type="button" class="case-link" data-case="'+escape(r[0])+'">'+esc(r[1])+'</button>',
          esc(r[2]),'<span class="status-badge '+escape(r[0] === "helena" ? "warning" : r[7] || "neutral")+'">'+esc(r[3])+'</span>',
          esc(r[4]),esc(r[5])
        ])) : '<p role="status">Nenhum caso neste filtro.</p>');
    }
    if (route === "novo") {
      const d = state.draft || {};
      const areas = root.DZTribunalViews?.routes?.filter(([r])=>r.startsWith("area/")).map(([,a])=>a)
        || ["Consumidor","Trabalhista","Civil","Bancário"];
      return title("Novo caso")+'<div class="g2"><section class="card form case-form">'+
        field("Cliente",'<input name="cliente" value="'+escape(d.cliente)+'">')+
        field("Parte contrária",'<input name="parte" value="'+escape(d.parte)+'">')+
        field("Área",'<select name="area">'+areas.map(a=>'<option'+(a===d.area?' selected':'')+'>'+escape(a)+'</option>').join("")+'</select>')+
        field("O que aconteceu",'<textarea name="relato" rows="3">'+escape(d.relato)+'</textarea>')+
        '</section>'+box("Autos",
          '<div class="form case-upload-actions">'+
          '<input type="file" multiple hidden data-case-file-input aria-label="Escolher arquivos locais">'+
          '<button type="button" class="btn-secondary" data-case-file-choose>Escolher arquivos</button>'+
          '<button type="button" class="btn-secondary" data-case-drive-open>Trazer do Google Drive</button></div>'+
          '<div data-case-drive-picker>'+drivePicker(d.driveOpen)+'</div>'+
          '<details class="case-venue"><summary>Onde tramita</summary>'+field("Onde tramita",'<input name="tramitacao" value="'+escape(d.tramitacao ?? "Juizado especial cível")+'">')+'</details>'+
          '<p>Somente demonstração local. Os nomes são exibidos para seleção. Nenhum conteúdo é lido ou enviado. Pausa e retomada são simuladas.</p>'+
          '<div data-case-file-list>'+fileList(d.localFiles || [])+'</div>')+
        '</div><div class="actions">'+act("create-case","Criar o caso","btn-primary")+'</div>';
    }
    const i = Number(route.split("/")[1])-1;
    const row = examples[i+1], detail = details[i];
    if (!row || !detail) return null;
    const area = root.DZTribunalViews?.routes?.find(([r,t])=>r.startsWith("area/") && t===row[2]);
    return title(row[1],row[2]+". "+row[5]+" páginas lidas.")+
      '<div class="g2">'+box("Documentos",table(["Documento","Situação"],detail[1].map(r=>r.map(esc))))+
      box("Próximo passo",'<div class="item"><strong>'+esc(row[3])+'</strong><span>'+esc(row[4])+'</span></div>'+
        '<div class="actions">'+go("sessao/"+detail[0],"Abrir a sessão simulada","btn-primary")+
        (area?go(area[0],"Ver a área","btn-secondary"):"")+go("caso/tribunal","Tribunal Virtual","btn-secondary")+
        (i===3?go("escritorio/recursos","Ver o recurso","btn-secondary"):"")+'</div>')+
      '</div><p>O caso de Helena Duarte mostra todas as telas de um caso, do envio à aprovação.</p>'+
      '<button type="button" class="btn-secondary" data-case="helena">Abrir o caso de Helena</button>';
  }
  function bind(container,state) {
    let nextFileId = 0;
    const allocateFileId = () => {
      const ids = selectedFiles(state).map(file=>Number(file.id) || 0);
      nextFileId = Math.max(nextFileId,...ids)+1;
      return nextFileId;
    };
    const refreshFiles = () => {
      const list = container.querySelector?.('[data-case-file-list]');
      if (list) list.innerHTML = fileList(selectedFiles(state));
    };
    if (state.draft && !Object.prototype.hasOwnProperty.call(state.draft,"tramitacao"))
      state.draft.tramitacao = "Juizado especial cível";
    const onChange = event => {
      const target = event.target;
      if (state.route === "novo" && event.type === "change" && target.matches('[data-case-file-input]')) {
        const files = selectedFiles(state);
        for (const file of Array.from(target.files || [])) {
          // Apenas o nome é copiado. Não retenha objetos File nem leia seus bytes.
          const id = allocateFileId();
          files.push({id, name: file.name, paused: false});
        }
        target.value = "";
        refreshFiles();
        return;
      }
      if (state.route === "novo" && target.name === "tramitacao" &&
          Object.prototype.hasOwnProperty.call(state.draft || {},target.name)) {
        state.draft[target.name] = target.value;
      }
      if (state.route === "novo" && target.matches('select[name="area"]') &&
          Object.prototype.hasOwnProperty.call(state.draft || {},target.name)) {
        state.draft[target.name] = target.value;
      }
    };
    // O renderer cria a linha com seis campos. Guarde o local como metadado
    // sem mudar esse contrato, depois que a ação de criação terminar.
    const onClick = event => {
      if (state.route === "novo") {
        if (event.target.closest?.('[data-case-file-choose]')) {
          container.querySelector?.('[data-case-file-input]')?.click();
          return;
        }
        const open = event.target.closest?.('[data-case-drive-open]');
        const close = event.target.closest?.('[data-case-drive-close]');
        const pick = event.target.closest?.('[data-case-drive-pick]');
        if (open || close || pick) {
          if (!state.draft) state.draft = {};
          state.draft.driveOpen = Boolean(open);
          if (pick) {
            const index = Number(pick.dataset.caseDrivePick);
            if (Number.isInteger(index) && driveExamples[index])
              selectedFiles(state).push({id:allocateFileId(), name:driveExamples[index][0], paused:false});
          }
          const picker = container.querySelector?.('[data-case-drive-picker]');
          if (picker) picker.innerHTML = drivePicker(state.draft.driveOpen);
          refreshFiles();
          return;
        }
        const toggle = event.target.closest?.('[data-case-file-toggle]');
        const remove = event.target.closest?.('[data-case-file-remove]');
        if (toggle || remove) {
          const files = selectedFiles(state);
          const id = Number(toggle ? toggle.dataset.caseFileToggle : remove.dataset.caseFileRemove);
          const index = files.findIndex(file => file.id === id);
          if (index >= 0) {
            if (toggle) files[index].paused = !files[index].paused;
            else files.splice(index, 1);
            refreshFiles();
          }
          return;
        }
      }
      if (state.route !== "novo" || !event.target.closest?.('[data-action="create-case"]')) return;
      const previous = state.createdCases?.length || 0;
      const tramitacao = state.draft?.tramitacao;
      const files = (state.draft?.localFiles || []).map(({name,paused})=>({name,paused}));
      queueMicrotask(() => {
        if (state.createdCases?.length > previous) {
          const created = state.createdCases[previous];
          if (created.tramitacao == null) created.tramitacao = tramitacao;
          if (created.responsavel == null) created.responsavel = "Marina Reis";
          // Compatível com o contrato do renderer, que copia apenas metadados.
          if (!Array.isArray(created.files)) created.files = files;
        }
      });
    };
    container.addEventListener("change",onChange);
    container.addEventListener("input",onChange);
    container.addEventListener("click",onClick,true);
    return () => {
      container.removeEventListener("change",onChange);
      container.removeEventListener("input",onChange);
      container.removeEventListener("click",onClick,true);
    };
  }
  view.bind = bind;
  if (typeof module !== "undefined" && module.exports) module.exports = view;
  if (root) root.DZCaseListFidelity = view;
})(typeof window !== "undefined" ? window : globalThis);
