/* AP-19 — somente demonstração. Carregar antes do renderer e consultar
 * window.DZServerSetupFidelity(route, state, helpers) antes da tela genérica.
 * Após renderizar, chamar DZServerSetupFidelity.bind(app, state, { refresh, navigate }).
 * refresh renderiza sincronamente. navigate recebe uma rota local, se necessário.
 * O retorno de bind remove os listeners. Nenhuma conexão ou credencial é usada.
 */
(function (root) {
  "use strict";
  function memory(state) {
    if (!state.serverSetupFidelity) state.serverSetupFidelity = {
      draft: state.server || "", message: "", error: false
    };
    return state.serverSetupFidelity;
  }
  function address(value) {
    const input = String(value || "").trim();
    if (!/^https:\/\//i.test(input) || input.length > 200) return null;
    try {
      const url = new URL(input);
      const authority = input.slice(input.indexOf("//") + 2).split(/[/?#\\]/, 1)[0];
      if (url.protocol !== "https:" || !url.hostname || authority.includes("@") ||
          url.username || url.password || input.includes("\\")) return null;
      return url.origin;
    } catch { return null; }
  }
  function reduce(state, action, value) {
    const m = memory(state);
    if (action === "draft") {
      m.draft = String(value || "").slice(0, 200);
      m.message = ""; m.error = false;
    } else if (action === "connect") {
      const origin = address(m.draft);
      if (!origin) {
        m.error = true;
        m.message = "Digite o endereço completo, começando com https:// e sem usuário ou senha.";
      } else {
        state.server = origin;
        state.mode = "servidor";
        m.draft = origin;
        m.error = false;
        m.message = "Conectado nesta prévia a " + origin + ". Nenhum servidor foi acessado.";
      }
    } else if (action === "local") {
      state.mode = "local";
      state.server = "";
      m.error = false;
      m.message = "Modo local escolhido. Seus casos continuam neste computador.";
    }
    return m;
  }
  function view(route, state, h) {
    if (route !== "config/servidor") return null;
    const m = memory(state), E = h.esc;
    const badge = (text, kind) => '<span class="status-badge '+kind+'">'+E(text)+'</span>';
    const local = state.mode !== "servidor";
    return '<section data-dz-server-view>'+h.title("Servidor do escritório",
      "Opção para escritórios grandes. Você pode voltar a usar só este computador.")+
      '<section class="card server-options"><div class="item"><div><strong>Só neste computador</strong>'+
      '<p>Para quem trabalha sozinho ou em equipe pequena. Não precisa de servidor.</p></div>'+
      (local ? badge("Escolhido","success") :
        '<button type="button" class="btn-secondary" data-dz-server-action="local">Usar assim</button>')+
      '</div><div class="item"><div><strong>Servidor do escritório</strong>'+
      '<p>Para escritório grande: todos entram no mesmo servidor, que o próprio escritório administra.</p></div>'+
      badge(local ? "Informe o endereço abaixo" : "Escolhido", local ? "info" : "success")+'</div></section>'+
      (local ? "" : '<section class="card"><p>Conectado, nesta prévia, a '+E(state.server)+
        '. Cada pessoa entra com a própria conta e vê só os casos liberados.</p>'+
        '<div class="item"><div><strong>Cópia de segurança</strong><p>Feita antes de qualquer mudança no programa real.</p></div>'+
        badge("Obrigatória","info")+'</div><div class="item"><div><strong>Quais casos vão</strong>'+
        '<p>No programa, você escolhe um a um. Esta prévia não move casos.</p></div></div></section>')+
      '<form class="card form server-form" data-dz-server-form novalidate>'+
      '<label class="field"><span>Endereço do servidor</span><input type="text" name="server" maxlength="200" '+
      'autocomplete="off" spellcheck="false" placeholder="https://servidor.seu-escritorio.example" value="'+E(m.draft)+'" '+
      (m.error ? 'aria-invalid="true" ' : '')+'aria-describedby="dz-server-help dz-server-status"></label>'+
      '<p id="dz-server-help">Quem cuida da informática do escritório informa este endereço. A conexão precisa ser segura (https).</p>'+
      '<div><button class="btn-primary" type="submit">Salvar e conectar</button></div></form>'+
      '<p id="dz-server-status" role="status" aria-live="polite">'+E(m.message)+'</p></section>';
  }
  view.bind = function (container, state, options = {}) {
    function inside(el) { return el && container.contains(el); }
    function input(event) {
      const el = event.target;
      if (inside(el.closest?.("[data-dz-server-form]")) && el.name === "server") {
        reduce(state, "draft", el.value);
        const section = el.closest("[data-dz-server-view]");
        el.removeAttribute("aria-invalid");
        const status = section?.querySelector("#dz-server-status");
        if (status) status.textContent = "";
      }
    }
    function submit(event) {
      const form = event.target.closest?.("[data-dz-server-form]");
      if (!inside(form)) return;
      event.preventDefault(); event.stopPropagation();
      reduce(state, "draft", form.elements.server.value);
      reduce(state, "connect");
      options.refresh?.();
      if (memory(state).error) container.querySelector("[data-dz-server-form] input")?.focus();
    }
    function click(event) {
      const button = event.target.closest?.('[data-dz-server-action="local"]');
      if (!inside(button)) return;
      event.preventDefault(); event.stopPropagation();
      reduce(state, "local");
      options.refresh?.();
      container.querySelector("[data-dz-server-form] input")?.focus();
    }
    container.addEventListener("input", input);
    container.addEventListener("submit", submit, true);
    container.addEventListener("click", click, true);
    return () => {
      container.removeEventListener("input", input);
      container.removeEventListener("submit", submit, true);
      container.removeEventListener("click", click, true);
    };
  };
  view.reduce = reduce;
  root.DZServerSetupFidelity = view;
})(typeof window !== "undefined" ? window : globalThis);
