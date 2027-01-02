import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("./server-setup-fidelity.js", import.meta.url), "utf8");
const esc = v => String(v).replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));
const helpers = {esc, title:(t,s) => "<h1>"+esc(t)+"</h1><p>"+esc(s)+"</p>"};
function setup() {
  const window = {};
  vm.runInNewContext(source, {window, URL});
  return window.DZServerSetupFidelity;
}
test("somente a rota de servidor usa a tela, com modo local inicial", () => {
  const view = setup(), state = {mode:"local", server:""};
  assert.equal(view("inicio",state,helpers),null);
  const html = view("config/servidor",state,helpers);
  assert.match(html,/Só neste computador/);
  assert.match(html,/Escolhido/);
  assert.match(html,/Salvar e conectar/);
});
test("rejeita HTTP, credenciais e endereços inválidos sem mudar o modo", () => {
  const view = setup(), state = {mode:"local", server:""};
  for (const value of ["", "http://example.com", "https://a:b@example.com",
    "https://@example.com", "https://example.com\\evil", "não é endereço"]) {
    view.reduce(state,"draft",value);
    const m = view.reduce(state,"connect");
    assert.equal(m.error,true, value);
    assert.equal(state.mode,"local");
    assert.equal(state.server,"");
    assert.match(view("config/servidor",state,helpers),/aria-invalid="true"/);
  }
});
test("simula conexão, mantém estado ao revisitar e volta ao local sem alterar casos", () => {
  const view = setup(), cases = [{id:1}], state = {mode:"local",server:"",cases};
  view.reduce(state,"draft"," https://servidor.example:8443/caminho ");
  view.reduce(state,"connect");
  assert.equal(state.server,"https://servidor.example:8443");
  assert.equal(state.mode,"servidor");
  const html = view("config/servidor",state,helpers);
  assert.match(html,/Usar assim/);
  assert.match(html,/Cópia de segurança/);
  assert.match(html,/Nenhum servidor foi acessado/);
  view.reduce(state,"local");
  assert.equal(state.mode,"local");
  assert.equal(state.server,"");
  assert.equal(state.cases,cases);
  assert.match(view("config/servidor",state,helpers),/value="https:\/\/servidor.example:8443"/);
});
test("escapa o rascunho e isola sessões", () => {
  const view = setup(), a = {}, b = {};
  view.reduce(a,"draft",'"><img src=x>');
  assert.doesNotMatch(view("config/servidor",a,helpers),/<img/);
  assert.doesNotMatch(view("config/servidor",b,helpers),/img src/);
});
test("bind trata formulário e retorno local e remove listeners", () => {
  const view = setup(), state = {}, listeners = new Map();
  let refreshes = 0, prevented = 0;
  const container = {
    contains: x => !!x,
    addEventListener: (k,fn) => listeners.set(k,fn),
    removeEventListener: k => listeners.delete(k),
    querySelector: () => ({focus(){}})
  };
  const unbind = view.bind(container,state,{refresh(){refreshes++;}});
  const form = {elements:{server:{value:"https://office.example"}}};
  const event = target => ({target, preventDefault(){prevented++;},stopPropagation(){}});
  listeners.get("submit")(event({closest:()=>form}));
  assert.equal(state.mode,"servidor");
  listeners.get("click")(event({closest:()=>({})}));
  assert.equal(state.mode,"local");
  assert.equal(refreshes,2);
  assert.equal(prevented,2);
  unbind();
  assert.equal(listeners.size,0);
});
