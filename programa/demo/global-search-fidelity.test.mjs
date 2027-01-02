import test from "node:test";
import assert from "node:assert/strict";
import view from "./global-search-fidelity.js";

const esc = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const h = {esc,title:(a,b)=>"<h1>"+esc(a)+"</h1><p>"+esc(b)+"</p>"};
const render = state => view("busca",state,h);

test("intercepta somente busca e preserva o estado inicial",()=>{
  const state = {};
  for (const route of ["inicio","caso/documentos","busca/extra",""]) assert.equal(view(route,state,h),null);
  assert.match(render(state),/Busca em todos os casos/);
  assert.match(render(state),/value="defeito"/);
  assert.match(render(state),/Helena Duarte/);
  assert.match(render(state),/Rita Campos/);
  assert.deepEqual(state,{});
});

test("consulta vazia, inexistente e acentos têm estados distintos",()=>{
  assert.match(render({globalSearchDemo:{query:"  "}}),/Digite o que deseja/);
  assert.match(render({globalSearchDemo:{query:"inexistente"}}),/Nada encontrado/);
  assert.match(render({globalSearchDemo:{query:"ATENDIMENTO TECNICO"}}),/Relatório de atendimento técnico/);
  assert.doesNotMatch(render({globalSearchDemo:{query:"ATENDIMENTO TECNICO"}}),/Carlos Mota/);
});

test("entrada é escapada e seleção inválida não abre página",()=>{
  const html = render({globalSearchDemo:{query:'"><script>alert(1)</script>',selected:0}});
  assert.doesNotMatch(html,/<script>/);
  assert.match(html,/&lt;script&gt;/);
  assert.match(html,/Nada encontrado/);
  assert.match(render({globalSearchDemo:{query:"defeito",selected:0}}),/Página do documento/);
  assert.doesNotMatch(render({globalSearchDemo:{query:"defeito",selected:99}}),/Página do documento/);
});

test("bind atualiza consulta, abre página, volta e navega sem duplicar eventos",()=>{
  const handlers = {};
  const area = {innerHTML:""};
  const section = {querySelector:()=>area};
  const container = {
    addEventListener:(type,fn)=>{ assert.equal(handlers[type],undefined); handlers[type]=fn; },
    contains:()=>true, querySelector:()=>null
  };
  const state = {};
  let refreshes=0, destination=null;
  const callbacks = {refresh:()=>refreshes++,navigate:r=>destination=r};
  view.bind(container,state,callbacks);
  view.bind(container,state,callbacks);
  const input = {value:"defeito",closest:()=>section};
  handlers.input({target:{closest:()=>input}});
  assert.match(area.innerHTML,/Abrir na página/);
  const click = dataset => handlers.click({
    target:{closest:()=>({dataset,closest:()=>section})},
    preventDefault(){},stopPropagation(){}
  });
  click({gsOpen:"99"});
  assert.equal(state.globalSearchDemo.selected,null);
  click({gsOpen:"0"});
  assert.equal(state.globalSearchDemo.selected,0);
  click({gsAction:"back"});
  assert.equal(state.globalSearchDemo.selected,null);
  click({gsOpen:"4"});
  click({gsAction:"case"});
  assert.equal(destination,"outro/3");
  assert.equal(refreshes,3);
});
