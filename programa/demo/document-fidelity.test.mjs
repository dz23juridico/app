import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source=fs.readFileSync(new URL("./document-fidelity.js",import.meta.url),"utf8");
const window={};
vm.runInNewContext(source,{window});
const render=window.DZDocumentFidelity;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const h={
  esc,title:(t,s,a="")=>"<header><h1>"+esc(t)+"</h1><p>"+esc(s)+"</p>"+a+"</header>",
  box:(t,b)=>"<section><h2>"+esc(t)+"</h2>"+b+"</section>",
  table:(heads,rows)=>"<table><thead>"+heads.map(v=>"<th>"+esc(v)+"</th>").join("")+"</thead><tbody>"+
    rows.map(row=>"<tr>"+row.map(v=>"<td>"+v+"</td>").join("")+"</tr>").join("")+"</tbody></table>",
  go:(r,l)=>'<button data-route="'+esc(r)+'">'+esc(l)+'</button>'
};

function mounted(route) {
  const listeners={}, state={};
  let html=render(route,state,h);
  const view={
    dataset:{dzDocumentFidelity:route},isConnected:true,
    replaceWith(next){html=next.html;},
    querySelector(){return null;},querySelectorAll(){return [];}
  };
  const container={
    contains:v=>v===view,
    addEventListener:(type,fn)=>{listeners[type]=fn;},
    removeEventListener:type=>{delete listeners[type];},
    ownerDocument:{createElement(tag){
      if(tag!=="template") throw Error(tag);
      const content={firstElementChild:{focus(){},querySelectorAll(){return [];},querySelector(){return null;}}};
      return {content,set innerHTML(value){content.firstElementChild.html=value;}};
    }}
  };
  const dispose=render.bind(container,state,h);
  const click=key=>listeners.click({target:{closest:()=>({dataset:{dzDocAction:key},closest:()=>view})},preventDefault(){}});
  const input=(key,value)=>listeners.input({target:{dataset:{dzDocField:key},value,closest:()=>view}});
  return {state,click,input,get html(){return html;},rerender:()=>render(route,state,h),dispose,listeners};
}

test("rotas globais têm conteúdo e não interceptam outras telas",()=>{
  const state={};
  for(const route of render.routes) {
    const html=render(route,state,h);
    assert.match(html,/<h1>/,route);
    assert.doesNotMatch(html,/undefined/,route);
  }
  for(const route of ["inicio","caso/tabela","empresa/contratos","contratos/desconhecido"])
    assert.equal(render(route,state,h),null);
  assert.match(render("biblioteca",state,h),/12 casos/);
  assert.match(render("contratos/analise",state,h),/Cláusula ausente/);
});

test("perguntas e respostas são locais e páginas são abertas e fechadas",()=>{
  const m=mounted("tabela");
  m.click("column"); m.input("question:0","Quem assinou?");
  m.click("page:41"); assert.match(m.html,/Página de origem · fl. 41/);
  m.click("close"); m.click("answer:0:41");
  m.input("response","<revisar>"); m.click("save-answer");
  assert.match(m.html,/&lt;revisar&gt;/);
  assert.match(m.html,/Quem assinou/);
  assert.doesNotMatch(render("tabela",{},h),/Quem assinou/);
  m.dispose(); assert.deepEqual(Object.keys(m.listeners),[]);
});

test("roteiro exige nome e passos e pode ser selecionado",()=>{
  const m=mounted("roteironovo");
  m.click("create"); assert.match(m.html,/Preencha o nome/);
  m.input("script-name","Revisão"); m.input("script-steps","Ler e conferir.");
  m.click("create");
  assert.match(render("roteiros",m.state,h),/Revisão/);
  const list=mounted("roteiros");
  list.click("script:0"); assert.match(list.html,/Ler os autos/);
});

test("timbre e parecer mantêm decisões locais com valores escapados",()=>{
  const m=mounted("timbrado");
  m.input("nome","<Escritório>");
  m.click("color:#17633f"); m.click("save-paper");
  assert.match(m.html,/&lt;Escritório&gt;/);
  assert.match(m.html,/#17633f/);
  assert.match(m.html,/Timbre salvo nesta sessão/);
  const p=mounted("contratos/parecer");
  p.click("premissa"); assert.match(p.html,/Premissa confirmada/);
});

test("papel timbrado apresenta folha, controles de modelo e ações de exportação",()=>{
  const m=mounted("timbrado");
  for(const model of ["Faixa lateral","Clássico","Cabeçalho cheio","Discreto","Moldura"])
    assert.ok(m.html.includes('data-dz-doc-action="model:'+model+'"'));
  assert.match(m.html,/data-dz-doc-paper data-modelo="Faixa lateral" data-cor="#5b3410"/);
  assert.match(m.html,/dz-paper-signature/);
  assert.match(m.html,/dz-paper-footer/);
  for(const action of ["print","word","save-paper"])
    assert.ok(m.html.includes('data-dz-doc-action="'+action+'"'));
  m.click("model:Moldura");
  assert.match(m.html,/data-modelo="Moldura"/);
  assert.match(m.html,/data-dz-doc-action="model:Moldura" aria-pressed="true"/);
  m.input("nome","<Escritório>");
  m.click("save-paper");
  assert.match(m.html,/&lt;Escritório&gt;/);
  assert.equal(render.paperFor(m.state).modelo,"Moldura");
});

test("não usa rede ou armazenamento persistente",()=>{
  assert.doesNotMatch(source,/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage)\b/);
});

test("alterar pergunta invalida respostas vinculadas e rascunho",()=>{
  const m=mounted("tabela");
  m.click("column"); m.input("question:0","Quem assinou?");
  m.click("answer:0:41"); m.input("response","Marina"); m.click("save-answer");
  assert.match(m.html,/Marina/);
  m.input("question:0","Qual o valor?");
  m.click("answer:0:41");
  assert.doesNotMatch(m.html,/Marina/);
  m.input("response","Rascunho");
  m.input("question:0","Qual a data?");
  m.click("save-answer");
  assert.doesNotMatch(m.html,/Rascunho/);
});

test("biblioteca e estúdio mantêm ordem e destinos da prévia",()=>{
  const state={};
  const library=render("biblioteca",state,h);
  assert.equal(library,render("biblio",state,h).replace('data-dz-document-fidelity="biblio"','data-dz-document-fidelity="biblioteca"'));
  const names=["Réplica, produto com defeito","Petição inicial, cobrança indevida","Contrato de honorários","Tabela de custas do escritório"];
  let previous=-1;
  for(const name of names) {
    const index=library.indexOf(name);
    assert.ok(index>previous,name);
    previous=index;
  }
  assert.equal((library.match(/data-route="estudio"/g)||[]).length,4);
  const studio=render("estudio",state,h);
  assert.match(studio,/class="grid"/);
  for(const route of ["caso/peca","escritorio/calculos","caso/visual"])
    assert.ok(studio.includes('data-route="'+route+'"'),route);
  assert.equal((studio.match(/<section>/g)||[]).length,3);
});

test("nova pergunta fica no cabeçalho e consultar origem preserva a resposta em edição",()=>{
  const m=mounted("tabela");
  assert.match(m.html,/<header>[\s\S]*data-dz-doc-action="column"[\s\S]*<\/header>/);
  m.click("column"); m.input("question:0","Quem assinou?");
  m.click("answer:0:41"); m.input("response","Conferir assinatura");
  m.click("page:41"); assert.match(m.html,/Página de origem · fl. 41/);
  assert.match(m.html,/Conferir assinatura/);
  m.click("close"); m.click("save-answer");
  assert.match(m.html,/Conferir assinatura/);
});

test("ALTA-03: o padrão salvo é independente do rascunho e usado na peça",()=>{
  const m=mounted("timbrado");
  m.input("nome","Escritório Alfa");
  m.input("modelo","Moldura");
  m.input("cor","#123456");
  m.click("save-paper");
  m.input("nome","Rascunho posterior");
  const saved=render.paperFor(m.state);
  assert.equal(saved.nome,"Escritório Alfa");
  assert.equal(saved.modelo,"Moldura");
  assert.equal(saved.cor,"#123456");
  saved.nome="Alteração externa";
  assert.equal(render.paperFor(m.state).nome,"Escritório Alfa");
  const markup=render.letterhead({...saved,nome:"<Alfa>"},esc)+"Corpo"+render.paperEnd(saved,esc);
  assert.match(markup,/data-modelo="Moldura"/);
  assert.match(markup,/data-cor="#123456"/);
  assert.match(markup,/&lt;Alfa&gt;/);
  assert.match(markup,/dz-paper-footer/);
  assert.doesNotMatch(markup,/<Alfa>/);
  assert.equal(render.paperFor({}).nome,"Reis Advocacia");
});

test("ALTA-03: timbre rejeita cor, modelo e imagem fora do contrato",()=>{
  const p={...render.paperFor({}),cor:'" onclick="x',modelo:'<script>',logo:'javascript:alert(1)'};
  const markup=render.letterhead(p,esc)+render.paperEnd(p,esc);
  assert.match(markup,/data-cor="#10263a"/);
  assert.match(markup,/data-modelo="Faixa lateral"/);
  assert.doesNotMatch(markup,/javascript:|<script>/);
});
