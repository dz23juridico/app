import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const context = vm.createContext({ window: {} });
vm.runInContext(readFileSync(new URL("./sofia-fidelity.js", import.meta.url), "utf8"), context);
const view = context.window.DZSofiaFidelity;
const h = {
  title: t => '<h1>'+t+'</h1>',
  go: (r,t) => '<button data-route="'+r+'">'+t+'</button>',
  page: n => '<button data-page="'+n+'">fls. '+n+'</button>'
};

test("somente as três rotas da Sofia e atalhos da entrada", () => {
  const state = {};
  const html = view("inicio",state,h);
  for (const label of ["Olá, Marina","Abrir caso novo","Montar pedidos","Escrever a peça",
    "Conferir citações","Debater uma tese","Comparar documentos","Hoje pedem você"]) assert.ok(html.includes(label));
  assert.equal(view("casos",state,h),null);
  assert.match(view("conversa",state,h), /Continue a conversa/);
});

test("conversa do caso começa com a pergunta e fontes da prévia", () => {
  const html = view("caso/sofia",{},h);
  for (const n of [38,41,124]) assert.ok(html.includes('data-page="'+n+'"'));
  assert.match(html,/A loja provou o mau uso/);
  assert.match(html,/Levar ao debate/);
  assert.match(html,/Montar os pedidos/);
});

test("envio local preserva canais, escapa texto e não chama IA", () => {
  const state = {};
  assert.equal(view.reduce(state,"enviar","   ","inicio"),false);
  assert.equal(view.reduce(state,"enviar","<script>alert(1)</script>","inicio"),true);
  const html = view("conversa",state,h);
  assert.match(html,/&lt;script&gt;/);
  assert.doesNotMatch(html,/<script>/);
  assert.match(html,/não está ligada a uma IA/);
  assert.equal(view.reduce(state,"enviar","Pergunta sobre perícia","caso/sofia"),true);
  assert.equal(state.sofiaFidelity.geral.length,1);
  assert.equal(state.sofiaFidelity.caso.length,1);
  assert.equal(view.reduce(state,"enviar","texto","casos"),false);
});

test("documentos e modelo são escolhas simuladas com validação", () => {
  const state = {};
  assert.equal(view.reduce(state,"documentos"),true);
  assert.match(view("inicio",state,h),/Documentos de exemplo/);
  assert.equal(view.reduce(state,"anexar","inexistente"),false);
  assert.equal(view.reduce(state,"anexar","autos-principais.pdf"),true);
  view.reduce(state,"anexar","autos-principais.pdf");
  assert.equal(state.sofiaFidelity.files.length,1);
  view.reduce(state,"modelo");
  assert.match(view("inicio",state,h),/Qual IA usar/);
  assert.equal(view.reduce(state,"provedor","desconhecido"),false);
  view.reduce(state,"provedor","Claude");
  assert.match(view("inicio",state,h),/Claude/);
  view.reduce(state,"retirar","autos-principais.pdf");
  assert.equal(state.sofiaFidelity.files.length,0);
});

test("bind substitui listeners e envia pela navegação fornecida", () => {
  const listeners = new Map();
  const element = {
    addEventListener: (type,fn) => { assert.ok(!listeners.has(type)); listeners.set(type,fn); },
    removeEventListener: (type,fn) => { if (listeners.get(type)===fn) listeners.delete(type); },
    contains: () => true
  };
  const state = {};
  let destination = "";
  const old = view.bind(element,state);
  const dispose = view.bind(element,state,{navigate:r=>destination=r});
  old();
  assert.equal(listeners.size,3);
  let prevented = false;
  listeners.get("submit")({
    target:{dataset:{sofiaForm:"inicio"},querySelector:()=>({value:"Pergunta"})},
    preventDefault:()=>prevented=true, stopPropagation:()=>{}
  });
  assert.equal(prevented,true);
  assert.equal(destination,"conversa");
  assert.equal(state.sofiaFidelity.geral.length,1);
  dispose();
  assert.equal(listeners.size,0);
});
