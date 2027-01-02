/* AP-19m. Demonstração local da Sofia. Carregar antes do renderer.
 * DZSofiaFidelity(route, state, helpers) retorna null fora das três rotas.
 * bind(container, state, { refresh, navigate }) intercepta apenas controles próprios.
 * REV-01: fornecer state.caseId do caso selecionado antes de view/bind.
 * Mensagens e rascunhos de caso são separados por identificador.
 * A guarda do renderer para Helena deve ser revista após integrar o contexto
 * autorizado de cada caso. As fontes fixas pertencem somente a Helena.
 * O identificador local da prévia não substitui autorização no servidor.
 */
(function (root) {
  "use strict";
  // Folha própria das conversas, permitida pela política local de estilos.
  if (typeof document !== "undefined") {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "sofia-fidelity.css";
    document.head.appendChild(link);
  }
  const routes = new Set(["inicio", "conversa", "caso/sofia"]);
  const bindings = new WeakMap();
  const dialogs = new WeakMap();
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
  const examples = ["autos-principais.pdf", "provas-cliente.pdf"];
  function memory(state) {
    if (!state.sofiaFidelity) state.sofiaFidelity = {
      geral: [], caso: [], casos: {}, drafts: {}, files: [], provider: "Automático", dialog: "", message: ""
    };
    return state.sofiaFidelity;
  }
  const caseId = state => String(state.caseId || "helena");
  const draftKey = (state, route) => route === "caso/sofia" ? route + ":" + caseId(state) : route;
  function caseMessages(m, state) {
    if (caseId(state) === "helena") return m.caso;
    m.casos ||= {};
    const id = caseId(state);
    if (!Object.hasOwn(m.casos, id)) Object.defineProperty(m.casos, id, {value: [], enumerable:true, configurable:true, writable:true});
    return m.casos[id];
  }
  const matchesExample = (text, state, route) => route === "caso/sofia" && caseId(state) === "helena" &&
    String(text).trim().toLocaleLowerCase("pt-BR").replace(/\s+/g, " ") === "a loja provou o mau uso?";
  function reduce(state, action, value, route = "inicio") {
    if (!routes.has(route)) return false;
    const m = memory(state);
    if (action === "enviar") {
      const text = String(value ?? "").trim();
      if (!text) return false;
      const messages = route === "caso/sofia" ? caseMessages(m, state) : m.geral;
      messages.push({ text, files: [...m.files], cited: matchesExample(text, state, route) });
      m.drafts[draftKey(state, route)] = "";
      if (route === "inicio") m.drafts.conversa = "";
      m.files = [];
      m.message = "";
      return true;
    }
    if (action === "documentos" || action === "modelo") {
      m.dialog = action;
    } else if (action === "fechar") {
      m.dialog = "";
    } else if (action === "anexar" && examples.includes(value)) {
      if (!m.files.includes(value)) m.files.push(value);
      m.dialog = "";
    } else if (action === "retirar" && examples.includes(value)) {
      m.files = m.files.filter(f => f !== value);
    } else if (action === "provedor" && ["Automático", "ChatGPT", "Claude", "Modelo local"].includes(value)) {
      m.provider = value;
      m.dialog = "";
    } else return false;
    return true;
  }
  function view(route, state, h) {
    if (!routes.has(route)) return null;
    const m = memory(state);
    const button = (action, label, value = "") =>
      '<button type="button" class="btn-secondary" data-sofia-action="'+esc(action)+'" data-value="'+esc(value)+'">'+esc(label)+'</button>';
    const compose = placeholder =>
      '<form class="composer" data-sofia-form="'+esc(route)+'"><textarea name="mensagem" aria-label="Mensagem para a Sofia" placeholder="'+esc(placeholder)+'" rows="2">'+esc(m.drafts[draftKey(state, route)] || "")+'</textarea>'+
      '<div class="composer-tools">'+button("documentos","Documentos")+button("modelo",m.provider)+'<button class="btn-primary" type="submit" aria-label="Enviar"><span aria-hidden="true">&#8594;</span></button></div>'+
      m.files.map(f=>'<div>'+esc(f)+' '+button("retirar","Retirar",f)+'</div>').join("")+'</form>';
    const page = n => h.page(n);
    const response = q => q.cited
      ? '<p>Não. A loja afirma mau uso '+page(124)+', mas não juntou laudo. O próprio técnico da loja registrou o mesmo defeito duas vezes e recomendou a troca '+page(38)+' '+page(41)+'.</p>'+
        '<p>O ponto fraco: o segundo relatório não explica a causa, e a loja pode pedir perícia.</p>'+
        '<div class="actions">'+h.go("caso/debate","Levar ao debate","btn-secondary")+h.go("caso/pedidos","Montar os pedidos","btn-secondary")+'</div>'
      : '<p>Esta é uma prévia, então a Sofia não está ligada a uma IA. Confira as fontes dos autos antes de usar uma resposta.</p>';
    let body;
    if (route === "inicio") {
      body = '<div class="sofia-home"><div class="sofia-intro"><img class="sofia-mark" src="escudo.png" alt=""><h1>Olá, Marina</h1></div>'+
        compose("Pergunte sobre um caso, peça uma minuta ou anexe documentos")+
        '<p class="ai-note">A IA pode errar. Confira as páginas citadas antes de usar.</p>'+
        '<div class="suggestions">'+[
          ["novo","Abrir caso novo"],["caso/pedidos","Montar pedidos"],["caso/peca","Escrever a peça"],
          ["caso/peca","Conferir citações"],["caso/debate","Debater uma tese"],["tabela","Comparar documentos"]
        ].map(([r,t])=>h.go(r,t,"suggestion")).join("")+'</div>'+
        '<div class="attention"><span><strong>Hoje pedem você:</strong> '+(state.caseViews?.aprovado ? "uma peça" : "duas peças")+
        ' para aprovar e prazos em 2 dias.</span> '+h.go("aprovacoes","Ver","btn-secondary")+'</div></div>';
    } else {
      const messages = route === "caso/sofia" ? caseMessages(m, state) : m.geral;
      body = '<div class="sofia-conversation" aria-label="Conversa com a Sofia">'+
        (route === "caso/sofia" && caseId(state) === "helena" ? [{text:"A loja provou o mau uso?", cited:true}, ...messages] : messages).map(q=>'<div class="user-message">'+esc(q.text)+(q.files || []).map(f=>'<div>'+esc(f)+'</div>').join("")+'</div><section class="answer"><div class="answer-name"><img src="escudo.png" alt=""><strong>Sofia</strong></div>'+response(q)+'</section>').join("")+
        compose(route === "caso/sofia" ? "Pergunte sobre este caso" : "Continue a conversa") + '</div>';
    }
    if (m.dialog) {
      const choices = m.dialog === "documentos"
        ? examples.map(f=>button("anexar",f,f)).join("")
        : ["Automático","ChatGPT","Claude","Modelo local"].map(p=>button("provedor",p,p)).join("");
      body += '<section role="dialog" aria-modal="true" tabindex="-1" aria-label="Opções da Sofia" class="card"><h2>'+
        (m.dialog === "documentos" ? "Documentos de exemplo" : "Qual IA usar")+
        '</h2><p>Somente demonstração local.</p><div class="actions">'+choices+button("fechar","Fechar")+'</div></section>';
    }
    return '<section data-sofia-view="'+esc(route)+'">'+body+'</section>';
  }
  function bind(element, state, options = {}) {
    bindings.get(element)?.();
    const findDialog = () => element.querySelector?.('[data-sofia-view] [role="dialog"][aria-modal="true"]');
    const focusable = dialog => Array.from(dialog.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex="0"]'));
    const dialogState = dialogs.get(element) || { opener: null };
    dialogs.set(element, dialogState);
    const focusDialog = () => {
      const dialog = findDialog();
      if (dialog) (focusable(dialog)[0] || dialog).focus();
    };
    const closeDialog = () => {
      const route = dialogState.opener?.route || "inicio";
      reduce(state, "fechar", "", route);
      options.refresh?.();
      const target = dialogState.opener && Array.from(element.querySelectorAll?.("[data-sofia-action]") || []).find(b =>
        b.dataset.sofiaAction === dialogState.opener.action && b.closest("[data-sofia-view]")?.dataset.sofiaView === dialogState.opener.route);
      target?.focus();
      dialogState.opener = null;
    };
    const keydown = event => {
      const dialog = findDialog();
      if (!dialog) return;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeDialog();
      } else if (event.key === "Tab") {
        const items = focusable(dialog);
        const active = element.ownerDocument?.activeElement;
        if (!items.length || (event.shiftKey && active === items[0]) || (!event.shiftKey && active === items[items.length - 1]) || !dialog.contains(active)) {
          event.preventDefault();
          (items.length ? items[event.shiftKey ? items.length - 1 : 0] : dialog).focus();
        }
      }
    };
    const click = event => {
      const b = event.target.closest?.("[data-sofia-action]");
      if (!b || !element.contains(b)) return;
      const route = b.closest("[data-sofia-view]")?.dataset.sofiaView;
      if (!routes.has(route)) return;
      event.preventDefault();
      event.stopPropagation();
      const action = b.dataset.sofiaAction;
      if (action === "fechar") return closeDialog();
      if (action === "documentos" || action === "modelo") dialogState.opener = {route, action};
      if (reduce(state,action,b.dataset.value,route)) {
        options.refresh?.();
        if (memory(state).dialog) focusDialog();
        else if (dialogState.opener) {
          const target = Array.from(element.querySelectorAll?.("[data-sofia-action]") || []).find(b =>
            b.dataset.sofiaAction === dialogState.opener.action && b.closest("[data-sofia-view]")?.dataset.sofiaView === dialogState.opener.route);
          target?.focus();
          dialogState.opener = null;
        }
      }
    };
    const input = event => {
      const form = event.target.closest?.("[data-sofia-form]");
      if (form && routes.has(form.dataset.sofiaForm)) memory(state).drafts[draftKey(state, form.dataset.sofiaForm)] = event.target.value;
    };
    const submit = event => {
      const form = event.target;
      const route = form.dataset?.sofiaForm;
      if (!routes.has(route)) return;
      event.preventDefault();
      event.stopPropagation();
      if (!reduce(state,"enviar",form.querySelector("textarea")?.value,route)) return;
      if (route === "inicio") options.navigate?.("conversa");
      else options.refresh?.();
    };
    element.addEventListener("keydown",keydown,true);
    element.addEventListener("click",click,true);
    element.addEventListener("input",input,true);
    element.addEventListener("submit",submit,true);
    const unbind = () => {
      element.removeEventListener("keydown",keydown,true);
      element.removeEventListener("click",click,true);
      element.removeEventListener("input",input,true);
      element.removeEventListener("submit",submit,true);
      if (bindings.get(element) === unbind) bindings.delete(element);
    };
    bindings.set(element,unbind);
    return unbind;
  }
  view.reduce = reduce;
  view.bind = bind;
  root.DZSofiaFidelity = view;
})(window);
