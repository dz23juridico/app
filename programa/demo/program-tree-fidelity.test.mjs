import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("./program-tree-fidelity.js", import.meta.url), "utf8");
const preview = fs.readFileSync(new URL("../../docs/plano/telas/PREVIA_APP.html", import.meta.url), "utf8");
const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function setup() {
  const window = {};
  vm.runInNewContext(source, { window });
  const render = window.DZProgramTreeFidelity;
  const state = {};
  const destinations = [];
  const helpers = {
    esc, title: t => '<h1>' + esc(t) + '</h1>',
    go: (r, t) => { destinations.push(r); return '<button data-route="' + esc(r) + '">' + esc(t) + '</button>'; }
  };
  return { render, state, helpers, destinations };
}

test("árvore preserva os nós e etapas da prévia oficial", () => {
  const start = preview.indexOf("ARV=") + 4;
  let depth = 0, quoted = false, escaped = false, end;
  for (let i = start; i < preview.length; i++) {
    const c = preview[i];
    if (quoted) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === '"') quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === "[" || c === "{") depth++;
    else if ((c === "]" || c === "}") && --depth === 0) { end = i + 1; break; }
  }
  assert.ok(start > 4 && end > start);
  const tree = JSON.parse(preview.slice(start, end));
  const t = setup();
  assert.equal(t.render("casos", t.state, t.helpers), null);
  const html = t.render("arvore", t.state, t.helpers);
  function verify(nodes) {
    for (const node of nodes) {
      if (!node.f.length) {
        assert.ok(html.includes(esc(node.n)), node.n);
        if (node.c) assert.ok(html.includes(esc(node.c)), node.c);
      }
      verify(node.f);
    }
  }
  verify(tree);
  assert.ok(html.includes("<details"));
  assert.ok(html.includes('aria-pressed="true">Todas'));
  for (const route of ["casos", "caso/inventario", "caso/peca", "config/sobre"])
    assert.ok(t.destinations.includes(route), route);
});

test("filtro mantém estado por sessão e troca o foco sem duplicar eventos", () => {
  const t = setup();
  let listener, section, html, focused;
  function makeSection(markup) {
    return {
      markup,
      replaceWith(next) { section = next; html = next.markup; },
      querySelectorAll() {
        return [...markup.matchAll(/data-dz-tree-stage="([^"]+)"/g)].map(m => ({
          dataset: { dzTreeStage: m[1] }, focus() { focused = m[1]; }
        }));
      }
    };
  }
  const container = {
    contains: el => el === section,
    ownerDocument: { createElement: () => ({
      set innerHTML(v) { this.content = { firstElementChild: makeSection(v) }; }
    }) },
    addEventListener: (type, fn) => { assert.equal(type, "click"); assert.equal(listener, undefined); listener = fn; },
    removeEventListener: (type, fn) => { if (listener === fn) listener = undefined; }
  };
  section = makeSection(t.render("arvore", t.state, t.helpers));
  const unbind = t.render.bind(container, t.state, t.helpers);
  t.render.bind(container, t.state, t.helpers);
  function click(stage, target = section) {
    let prevented = false;
    const button = { dataset: { dzTreeStage: stage }, closest: () => target };
    listener({ target: { closest: () => button }, preventDefault() { prevented = true; } });
    return prevented;
  }
  assert.equal(click("inexistente"), false);
  assert.equal(click("Lançamento", {}), false);
  assert.equal(click("Lançamento"), true);
  assert.equal(focused, "Lançamento");
  assert.ok(html.includes('aria-pressed="true">Lançamento'));
  assert.ok(!html.includes("<strong>EDIÇÃO EMPRESARIAL</strong>"));
  assert.ok(t.render("arvore", t.state, t.helpers).includes('aria-pressed="true">Lançamento'));
  assert.ok(t.render("arvore", {}, t.helpers).includes('aria-pressed="true">Todas'));
  assert.equal(click("Todas"), true);
  unbind(); // Uma remoção antiga não deve remover a ligação mais recente.
  assert.equal(typeof listener, "function");
});
