import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const context = vm.createContext({ window: {} });
vm.runInContext(readFileSync(new URL("./setup-fidelity.js", import.meta.url), "utf8"), context);
const view = context.window.DZSetupFidelity;
const esc = x => String(x).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const h = {
  esc,
  title: (t,s) => "<h1>"+esc(t)+"</h1><p>"+esc(s)+"</p>",
  go: (r,t) => '<button data-route="'+esc(r)+'">'+esc(t)+'</button>'
};

test("intercepta apenas primeiro uso e avisos, preservando Sofia", () => {
  const state = {};
  assert.equal(view("inicio",state,h),null);
  assert.equal(view("casos",state,h),null);
  for (const route of ["ativar","comeco","avisos"]) {
    const html = view(route,state,h);
    assert.ok(html.includes('data-dz-setup-view="'+route+'"'));
    assert.match(html,/Simulação local/);
    assert.doesNotMatch(html,/type="password"/);
  }
});

test("percorre as seis etapas locais e volta sem perder conferências", () => {
  const state = {};
  const act = (a,v) => view.reduce(state,a,v);
  act("mode","servidor");
  act("continuar");
  assert.equal(state.setupFidelity.step,0);
  act("mode","local");
  act("continuar");
  act("continuar");
  assert.equal(state.setupFidelity.step,1);
  act("maquina"); act("continuar");
  act("administrador"); act("continuar");
  act("acesso"); act("continuar");
  assert.equal(state.setupFidelity.step,3);
  act("copia"); act("continuar");
  act("ia"); act("provider","conta"); act("continuar");
  assert.equal(state.setupFidelity.step,4);
  act("ia"); act("continuar"); act("continuar");
  assert.equal(state.setupFidelity.step,5);
  assert.match(view("comeco",state,h),/data-route="inicio"/);
  act("voltar");
  assert.equal(state.setupFidelity.step,4);
});

test("avisos têm destinos ou respostas locais e rejeitam ações desconhecidas", () => {
  const state = {};
  const html = view("avisos",state,h);
  for (const label of ["Sem internet","A IA está fora do ar","Limite de gasto atingido","Arquivo não abre","Sem permissão","Lista vazia"]) assert.ok(html.includes(label));
  view.reduce(state,"aviso:arquivo");
  assert.equal(state.setupFidelity.notice,"arquivo");
  view.reduce(state,"aviso:invalido");
  assert.equal(state.setupFidelity.notice,"arquivo");
  assert.match(view("avisos",state,h),/Ação de exemplo registrada na memória/);
});

test("bind opcional registra e remove listeners e atualiza ações", () => {
  const handlers = new Map();
  const element = {
    addEventListener: (k,fn) => handlers.set(k,fn),
    removeEventListener: (k,fn) => { if (handlers.get(k)===fn) handlers.delete(k); },
    contains: () => true
  };
  const state = {};
  let refresh = 0;
  const unbind = view.bind(element,state,{refresh:()=>refresh++});
  let stopped = false;
  handlers.get("click")({target:{closest:()=>({dataset:{dzSetupAction:"continuar"}})},preventDefault(){},stopPropagation(){stopped=true;}});
  assert.equal(state.setupFidelity.step,1);
  assert.equal(stopped,true);
  handlers.get("change")({target:{dataset:{dzSetupField:"provider"},value:"conta"}});
  assert.equal(state.setupFidelity.provider,"conta");
  assert.equal(refresh,2);
  unbind();
  assert.equal(handlers.size,0);
});


test("ativação fictícia libera preparação e Sofia sem receber chaves", () => {
  const state = {};
  assert.match(view("ativar",state,h),/Simular ativação/);
  view.reduce(state,"ativar-exemplo");
  const html = view("ativar",state,h);
  assert.match(html,/data-route="comeco"/);
  assert.match(html,/data-route="inicio"/);
  assert.doesNotMatch(html,/<input|<textarea/);
});
