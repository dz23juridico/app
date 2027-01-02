/* AP-19: prévia local de Atualização e Sobre. Carregar apenas na demonstração.
 * Consultar DZAboutUpdateFidelity antes de DZSettingsFidelity (ambos atendem Sobre).
 * bind(contêiner, estado, helpers) habilita as ações após inserir o HTML.
 */
(function (root) {
  "use strict";
  const routes = new Set(["config/atualizacao", "config/sobre"]);
  const sessions = new WeakMap();
  const bindings = new WeakMap();
  function memory(state) {
    if (!sessions.has(state)) sessions.set(state, { messages: {} });
    return sessions.get(state);
  }
  function view(route, state, h) {
    const E = h.esc;
    const message = memory(state).messages[route] || "";
    const row = (title, desc, control = "") =>
      '<div class="settings-fidelity-row"><div><strong>' + E(title) +
      '</strong><p>' + E(desc) + '</p></div>' + control + '</div>';
    const badge = label => '<span class="status-badge success">✓ ' + E(label) + '</span>';
    const button = (key, label, primary = false) =>
      '<button type="button" class="' + (primary ? "btn-primary" : "btn-secondary") +
      '" data-dz-au-action="' + key + '">' + E(label) + '</button>';
    const update = route === "config/atualizacao";
    const body = update
      ? row("Versão nova pronta", "Assinatura conferida. Fazemos uma cópia antes.",
          button("agendar", "Atualizar às 20h", true)) +
        row("Base jurídica", "Leis e súmulas conferidas em 10/03/2027", badge("Em dia"))
      : row("DZ23 Jurídico.IA", "Versão 1.0.0, exemplo. Gratuito.", badge("Ativado")) +
        row("Conferir o instalador", "Diz se o arquivo instalado é o original",
          button("conferir", "Conferir")) +
        row("Licença do DZ23", "A definir pelo dono do projeto") +
        row("Créditos", "Construído sobre o Mike, de Open Legal Products, com licença MIT");
    // Reutiliza os estilos de linhas das configurações da demonstração.
    return '<section data-dz-settings-view data-dz-au-view="' + E(route) + '">' +
      h.title(update ? "Atualização" : "Sobre o programa", "") +
      '<section class="card">' + body + '</section>' +
      '<p role="status" aria-live="polite">' + E(message) + '</p></section>';
  }
  function render(route, state, helpers) {
    return routes.has(route) ? view(route, state, helpers) : null;
  }
  render.bind = function (container, state, helpers) {
    const previous = bindings.get(container);
    if (previous) container.removeEventListener("click", previous);
    const listener = event => {
      const button = event.target.closest?.("[data-dz-au-action]");
      const section = button?.closest("[data-dz-au-view]");
      if (!section || !container.contains(section)) return;
      const route = section.dataset.dzAuView;
      const action = button.dataset.dzAuAction;
      if ((route === "config/atualizacao" && action !== "agendar") ||
          (route === "config/sobre" && action !== "conferir") || !routes.has(route)) return;
      event.preventDefault();
      const messages = memory(state).messages;
      messages[route] = action === "agendar"
        ? "Atualização marcada, só nesta prévia."
        : "No programa, compara a assinatura do arquivo instalado.";
      const template = container.ownerDocument.createElement("template");
      template.innerHTML = view(route, state, helpers);
      const next = template.content.firstElementChild;
      section.replaceWith(next);
      next.querySelector("[data-dz-au-action]")?.focus();
    };
    container.addEventListener("click", listener);
    bindings.set(container, listener);
  };
  render.routes = Array.from(routes);
  root.DZAboutUpdateFidelity = render;
})(typeof window !== "undefined" ? window : globalThis);
