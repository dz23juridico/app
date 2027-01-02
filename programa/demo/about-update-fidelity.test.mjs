import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("./about-update-fidelity.js", import.meta.url), "utf8");
const esc = value => String(value).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const helpers = { esc, title: title => "<h1>" + esc(title) + "</h1>" };

function setup() {
  const window = {};
  vm.runInNewContext(source, { window });
  const render = window.DZAboutUpdateFidelity;
  const listeners = new Set();
  let html = "", section, focused = false;
  function makeSection(markup) {
    return {
      markup,
      dataset: { dzAuView: markup.match(/data-dz-au-view="([^"]+)"/)[1] },
      replaceWith(next) { section = next; html = next.markup; },
      querySelector() { return { focus() { focused = true; } }; }
    };
  }
  const container = {
    ownerDocument: {
      createElement() {
        return { set innerHTML(value) { this.content = { firstElementChild: makeSection(value) }; } };
      }
    },
    contains(node) { return node === section; },
    addEventListener(type, fn) { assert.equal(type, "click"); listeners.add(fn); },
    removeEventListener(type, fn) { listeners.delete(fn); }
  };
  const state = {};
  function open(route) {
    html = render(route, state, helpers);
    section = makeSection(html);
  }
  function click(key, targetSection = section) {
    let prevented = false;
    const button = { dataset: { dzAuAction: key }, closest: () => targetSection };
    for (const fn of listeners) fn({
      target: { closest: () => button },
      preventDefault() { prevented = true; }
    });
    return prevented;
  }
  return { render, state, container, listeners, open, click,
    get html() { return html; }, get focused() { return focused; } };
}

test("atende apenas as duas rotas e reproduz os textos da prévia", () => {
  const t = setup();
  for (const route of ["inicio", "config", "config/sobre/outro", "config/perfil"])
    assert.equal(t.render(route, t.state, helpers), null);
  t.open("config/atualizacao");
  for (const text of ["Atualização", "Versão nova pronta", "Atualizar às 20h", "Base jurídica", "10/03/2027", "Em dia"])
    assert.ok(t.html.includes(text), text);
  t.open("config/sobre");
  for (const text of ["Sobre o programa", "Versão 1.0.0, exemplo. Gratuito.", "Ativado", "Conferir o instalador", "Licença do DZ23", "licença MIT"])
    assert.ok(t.html.includes(text), text);
});

test("ações locais exibem avisos por rota e preservam foco", () => {
  const t = setup();
  t.render.bind(t.container, t.state, helpers);
  t.open("config/atualizacao");
  assert.equal(t.click("conferir"), false);
  assert.equal(t.click("agendar"), true);
  assert.match(t.html, /Atualização marcada, só nesta prévia/);
  assert.equal(t.focused, true);
  t.open("config/sobre");
  assert.doesNotMatch(t.html, /Atualização marcada/);
  assert.equal(t.click("conferir"), true);
  assert.match(t.html, /compara a assinatura do arquivo instalado/);
  t.open("config/atualizacao");
  assert.match(t.html, /Atualização marcada/);
  assert.doesNotMatch(t.render("config/atualizacao", {}, helpers), /Atualização marcada/);
});

test("vincular novamente não duplica eventos e ignora elementos externos", () => {
  const t = setup();
  t.render.bind(t.container, t.state, helpers);
  t.render.bind(t.container, t.state, helpers);
  assert.equal(t.listeners.size, 1);
  t.open("config/sobre");
  assert.equal(t.click("conferir", { dataset: { dzAuView: "config/sobre" } }), false);
  assert.equal(t.click("agendar"), false);
  assert.doesNotMatch(t.html, /compara a assinatura/);
});
