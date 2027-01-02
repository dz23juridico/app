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
  assert.equal(listeners.size,4);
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

test("resposta fixa exige a pergunta correspondente no caso Helena", () => {
  const state = {caseId:"helena"};
  view.reduce(state,"enviar","A loja provou o mau uso?","caso/sofia");
  view.reduce(state,"enviar","Qual a data da perícia?","caso/sofia");
  view.reduce(state,"enviar","A loja provou o mau uso?","inicio");
  assert.equal(state.sofiaFidelity.caso[0].cited,true);
  assert.equal(state.sofiaFidelity.caso[1].cited,false);
  assert.equal(state.sofiaFidelity.geral[0].cited,false);
  state.caseId = "outro";
  view.reduce(state,"enviar","A loja provou o mau uso?","caso/sofia");
  assert.equal(state.sofiaFidelity.casos.outro[0].cited,false);
  assert.doesNotMatch(view("caso/sofia",state,h),/Não. A loja afirma/);
  state.caseId = "helena";
  assert.match(view("caso/sofia",state,h),/Não. A loja afirma/);
});

test("envio limpa rascunho do canal e preserva rascunhos de outros casos", () => {
  const state = {caseId:"helena"};
  const element = {addEventListener(){},removeEventListener(){}};
  // Captura os listeners para exercitar a entrada usada pelo formulário.
  const listeners = new Map();
  element.addEventListener = (type,fn) => listeners.set(type,fn);
  element.removeEventListener = type => listeners.delete(type);
  view.bind(element,state);
  const input = (route,value) => listeners.get("input")({
    target:{value,closest:()=>({dataset:{sofiaForm:route}})}
  });
  input("caso/sofia","rascunho Helena");
  state.caseId = "outro";
  input("caso/sofia","rascunho outro");
  view.reduce(state,"enviar","rascunho outro","caso/sofia");
  assert.equal(state.sofiaFidelity.drafts["caso/sofia:outro"],"");
  assert.match(view("caso/sofia",state,h),/<textarea[^>]*><\/textarea>/);
  state.caseId = "helena";
  assert.match(view("caso/sofia",state,h),/rascunho Helena/);
  view.reduce(state,"enviar","rascunho Helena","caso/sofia");
  assert.equal(state.sofiaFidelity.drafts["caso/sofia:helena"],"");
});

test("diálogo recebe foco, contém Tab e devolve foco após Escape mesmo com novo bind", () => {
  const listeners = new Map();
  const state = {};
  let active = null;
  const document = {get activeElement(){return active;}};
  const item = () => ({focus(){active=this;}});
  const first = item(), last = item(), trigger = {
    ...item(), dataset:{sofiaAction:"documentos",value:""},
    closest:()=>({dataset:{sofiaView:"inicio"}})
  };
  const dialog = {
    querySelectorAll:()=>[first,last],
    contains:node=>node===first || node===last,
    focus(){active=this;}
  };
  const element = {
    ownerDocument:document,
    addEventListener:(type,fn)=>listeners.set(type,fn),
    removeEventListener:type=>listeners.delete(type),
    contains:()=>true,
    querySelector:()=>state.sofiaFidelity?.dialog ? dialog : null,
    querySelectorAll:()=>[trigger]
  };
  const refresh = () => view.bind(element,state,{refresh});
  view.bind(element,state,{refresh});
  const event = extra => ({preventDefault(){this.prevented=true;},stopPropagation(){},...extra});
  listeners.get("click")(event({target:{closest:()=>trigger}}));
  assert.equal(active,first);
  last.focus();
  const tab = event({key:"Tab"});
  listeners.get("keydown")(tab);
  assert.equal(tab.prevented,true);
  assert.equal(active,first);
  const back = event({key:"Tab",shiftKey:true});
  listeners.get("keydown")(back);
  assert.equal(active,last);
  const escape = event({key:"Escape"});
  listeners.get("keydown")(escape);
  assert.equal(escape.prevented,true);
  assert.equal(state.sofiaFidelity.dialog,"");
  assert.equal(active,trigger);
});

test("conversas usam coluna própria, identificação visual e preservam a entrada", () => {
  for (const route of ["conversa", "caso/sofia"]) {
    const state = {};
    view.reduce(state, "enviar", "Olá, Sofia", route);
    const html = view(route, state, h);
    assert.match(html, /class="sofia-conversation"/);
    assert.match(html, /class="answer-name"/);
    assert.match(html, /src="escudo.png" alt=""/);
    assert.doesNotMatch(html, /<h1>Sofia<\/h1>/);
    assert.match(html, /data-sofia-form=/);
  }
  assert.doesNotMatch(view("inicio", {}, h), /sofia-conversation/);
  const css = readFileSync(new URL("./sofia-fidelity.css", import.meta.url), "utf8");
  assert.match(css, /max-width:780px/);
  assert.doesNotMatch(css, /data-sofia-view="inicio"/);
});
