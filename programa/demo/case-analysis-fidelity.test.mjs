import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const context = vm.createContext({ window: {} });
vm.runInContext(readFileSync(new URL("./case-views.js", import.meta.url), "utf8"), context);
vm.runInContext(readFileSync(new URL("./case-analysis-fidelity.js", import.meta.url), "utf8"), context);
const view = context.window.DZCaseAnalysisFidelity;
const original = context.window.DZCaseViews;
const h = {
  title: (t, sub = "", action = "") => '<h1>'+t+'</h1>'+sub+action,
  box: (t, b) => '<section><h2>'+t+'</h2>'+b+'</section>',
  table: (heads, rows) => '<table><thead><tr>'+heads.map(x=>'<th>'+x+'</th>').join("")+
    '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join("")+'</tr>').join("")+'</tbody></table>',
  page: n => '<button data-page="'+n+'">fls. '+n+'</button>',
  go: (r, label) => '<button data-route="'+r+'">'+label+'</button>'
};

test("intercepta somente as seis rotas e mantém a navegação", () => {
  const state = {caseViews: original.initial()};
  const before = JSON.stringify(state);
  const titles = {
    "caso/provas":"Matriz de provas", "caso/angulos":"Ângulos do caso",
    "caso/contestado":"O que foi e o que não foi contestado",
    "caso/nulidades":"Radar de nulidades", "caso/prescricao":"Prescrição e decadência",
    "caso/documental":"Análise e impugnação de laudo"
  };
  for (const [route, title] of Object.entries(titles)) {
    const html = view(route, state, h);
    assert.ok(html.includes('<h1>'+title+'</h1>'));
    assert.ok(html.includes('data-analysis-view="'+route+'"'));
  }
  assert.equal(view("caso/quadro", state, h), null);
  assert.equal(JSON.stringify(state), before);
  assert.match(view("caso/angulos",state,h), /data-route="caso\/debate"/);
  assert.doesNotMatch(view("caso/angulos",state,h), /data-route="sessao\/tv04"/);
  assert.match(view("caso/documental",state,h), /data-route="sessao\/tv17"/);
});

test("matriz e comparação preservam referências e ressalvas da prévia", () => {
  const state = {};
  const proofs = view("caso/provas",state,h);
  for (const n of [38,41,29,57,124,103]) assert.ok(proofs.includes('data-page="'+n+'"'));
  for (const label of ["Com documento","Só alegado","Contraditório","Conferir"]) assert.ok(proofs.includes(label));
  const contested = view("caso/contestado",state,h);
  for (const label of ["Não contestado","Admitido em parte","Contestado","O advogado confere as exceções"]) assert.ok(contested.includes(label));
  assert.match(view("caso/prescricao",state,h), /Se faltar a data de início, o programa não calcula/);
  assert.match(view("caso/documental",state,h), /Este caso não tem laudo/);
});

test("decisões locais compartilham o objeto existente e não aprovam a peça", () => {
  const state = {caseViews: original.initial()};
  const shared = state.caseViews;
  for (const key of ["nu1","nu2","nu3","p1","p2"]) {
    assert.equal(view.reduce(state,"analise:"+key),true);
    assert.equal(view.reduce(state,"analise:"+key),false);
  }
  assert.equal(state.caseViews,shared);
  assert.equal(shared.aprovado,false);
  assert.equal(shared.decisoes.nu3,"Descartado");
  assert.match(view("caso/nulidades",state,h), /Em investigação/);
  assert.doesNotMatch(view("caso/nulidades",state,h), /data-analysis-action/);
  assert.match(original("caso/nulidades",state,{...h,act:()=>"",esc:String}), /Em investigação/);
  assert.match(view("caso/prescricao",state,h), /Confirmado/);
});

test("ações inválidas não modificam estado e decisões existentes são preservadas", () => {
  const state = {caseViews: {decisoes:{nu1:"Revisado"}, aprovado:true}};
  const before = JSON.stringify(state);
  for (const action of ["analise:nu0","analise:p3","analise:__proto__","analise:nu1","caso-aprovar"]) {
    assert.equal(view.reduce(state,action),false);
  }
  assert.equal(JSON.stringify(state),before);
  assert.match(view("caso/nulidades",state,h), /Revisado/);
});

test("bind é idempotente e atualiza apenas o contexto fornecido", () => {
  const listeners = [];
  const container = {addEventListener: (type,fn)=>listeners.push([type,fn])};
  view.bind(container,{},h);
  const state = {};
  view.bind(container,state,h);
  assert.equal(listeners.length,1);
  const section = {dataset:{analysisView:"caso/nulidades"},replaceWith: next=>{container.next=next;}};
  const target = {dataset:{analysisAction:"analise:nu1"},closest:()=>section};
  const heading = {focus:()=>{container.focused=true;}};
  const next = {querySelectorAll:()=>[],querySelector:()=>heading};
  container.contains = s=>s===section;
  container.ownerDocument = {createElement:()=>({content:{firstElementChild:next}})};
  let prevented=false;
  listeners[0][1]({target:{closest:()=>target},preventDefault:()=>{prevented=true;},stopPropagation:()=>{}});
  assert.equal(prevented,true);
  assert.equal(state.caseViews.decisoes.nu1,"Em investigação");
  assert.equal(container.next,next);
  assert.equal(container.focused,true);
});
