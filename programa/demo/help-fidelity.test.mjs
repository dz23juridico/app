import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("./help-fidelity.js", import.meta.url), "utf8");
const esc = value => String(value).replace(/[&<>"']/g, c =>
  ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
function setup() {
  const window = {};
  vm.runInNewContext(source, { window });
  const routes = [];
  const helpers = {
    esc, title: (a,b) => '<h1>'+esc(a)+'</h1><p>'+esc(b)+'</p>',
    go: route => { routes.push(route); return '<button>'+esc(route)+'</button>'; }
  };
  return { render: window.DZHelpFidelity, helpers, routes, state: {} };
}
test("rota própria e sete orientações com destinos da prévia", () => {
  const t = setup();
  assert.equal(t.render("config/ajuda", t.state, t.helpers), null);
  assert.equal(t.render("avisos", t.state, t.helpers), null);
  const html = t.render("ajuda", t.state, t.helpers);
  assert.match(html, /<h1>Ajuda<\/h1>/);
  assert.match(html, /type="search"/);
  assert.deepEqual(t.routes, ["novo","config/ia","escritorio/prazos","timbrado","tribunal","caso/peca","config/copia"]);
});
test("busca sem acentos, vazio, escape e isolamento de sessão", () => {
  const t = setup();
  let listener;
  const output = { innerHTML: "" };
  const section = { querySelector: () => output };
  const input = { value: "JÚRI", closest: () => section };
  const container = {
    contains: el => el === section,
    addEventListener: (_, fn) => { assert.equal(listener, undefined); listener = fn; },
    removeEventListener: (_, fn) => { if (listener === fn) listener = undefined; }
  };
  const unbind = t.render.bind(container, t.state, t.helpers);
  listener({ target: { closest: () => input } });
  assert.match(output.innerHTML, /Tribunal/);
  assert.doesNotMatch(output.innerHTML, /Como abro um caso/);
  input.value = '<img src=x onerror=alert(1)>';
  listener({ target: { closest: () => input } });
  assert.match(output.innerHTML, /Nada encontrado/);
  const html = t.render("ajuda", t.state, t.helpers);
  assert.match(html, /&lt;img/);
  assert.doesNotMatch(html, /<img/);
  assert.match(t.render("ajuda", {}, t.helpers), /Como abro um caso/);
  unbind();
  assert.equal(listener, undefined);
});
test("rebind substitui listener e ignora entradas fora da seção", () => {
  const t = setup();
  let listener;
  const container = {
    contains: () => false,
    addEventListener: (_, fn) => { assert.equal(listener, undefined); listener = fn; },
    removeEventListener: (_, fn) => { if (listener === fn) listener = undefined; }
  };
  const first = t.render.bind(container, t.state, t.helpers);
  const second = t.render.bind(container, t.state, t.helpers);
  first();
  assert.ok(listener);
  listener({ target: { closest: () => ({ value:"prazo", closest: () => ({}) }) } });
  assert.match(t.render("ajuda", t.state, t.helpers), /Como abro um caso/);
  second();
  assert.equal(listener, undefined);
});
