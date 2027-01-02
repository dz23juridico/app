/* AP-19: ajuda pesquisável da prévia local.
 * Carregar antes de renderer.js. Consultar DZHelpFidelity(route, state, helpers)
 * antes do fallback de rotas e chamar DZHelpFidelity.bind(app, state, helpers)
 * após renderizar. A rota config/ajuda permanece em DZSettingsFidelity.
 */
(function (root) {
  "use strict";
  const questions = [
    ["Como abro um caso?", "Clique em Casos e depois em Novo caso.", "novo"],
    ["Como ligo a minha IA?", "Entre com a sua conta ou informe uma chave.", "config/ia"],
    ["Como confirmo um prazo?", "Confira a conta e confirme o prazo.", "escritorio/prazos"],
    ["Como uso o meu timbre?", "Escolha modelo, cor e logotipo.", "timbrado"],
    ["Como treino para o júri?", "Abra o Tribunal Virtual e escolha Tribunal do Júri.", "tribunal"],
    ["Por que a peça está bloqueada?", "Resolva as citações e as mudanças da IA.", "caso/peca"],
    ["Como recupero uma cópia?", "Escolha a data e confira antes de trocar.", "config/copia"]
  ];
  const queries = new WeakMap();
  const bindings = new WeakMap();
  const normalize = value => String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  function results(query, helpers) {
    const term = normalize(query);
    const matches = questions.filter(row => normalize(row.join(" ")).includes(term));
    return matches.length ? matches.map(([question, answer, route]) =>
      '<div class="item"><div><strong>' + helpers.esc(question) + '</strong><p>' +
      helpers.esc(answer) + '</p></div>' + helpers.go(route, "Abrir", "btn-secondary") + '</div>'
    ).join("") : '<p>Nada encontrado. Tente outra palavra.</p>';
  }
  function render(route, state, helpers) {
    if (route !== "ajuda") return null;
    const query = queries.get(state) || "";
    return '<section data-dz-help>' + helpers.title("Ajuda", "Encontre orientações dentro do programa, sem internet.") +
      '<label class="field"><span>O que você precisa?</span><input type="search" data-dz-help-query placeholder="Exemplo: prazo, timbre, júri" value="' +
      helpers.esc(query) + '"></label><div class="card" data-dz-help-results aria-live="polite">' +
      results(query, helpers) + '</div></section>';
  }
  render.bind = function (container, state, helpers) {
    const previous = bindings.get(container);
    if (previous) container.removeEventListener("input", previous);
    const listener = event => {
      const input = event.target.closest?.("[data-dz-help-query]");
      const section = input?.closest("[data-dz-help]");
      if (!section || !container.contains(section)) return;
      const output = section.querySelector("[data-dz-help-results]");
      if (!output) return;
      queries.set(state, input.value);
      output.innerHTML = results(input.value, helpers);
    };
    container.addEventListener("input", listener);
    bindings.set(container, listener);
    return () => {
      container.removeEventListener("input", listener);
      if (bindings.get(container) === listener) bindings.delete(container);
    };
  };
  render.routes = ["ajuda"];
  root.DZHelpFidelity = render;
})(typeof window !== "undefined" ? window : globalThis);
