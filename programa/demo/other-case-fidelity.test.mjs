import test from "node:test";
import assert from "node:assert/strict";
import view from "./other-case-fidelity.js";
const esc = x => String(x ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const h = {
  esc, title:(a,b)=>"<h1>"+esc(a)+"</h1>"+esc(b), box:(a,b)=>esc(a)+b,
  table:(a,rows)=>a.map(esc).join(" ")+rows.map(r=>r.join(" ")).join(" "),
  go:(r,t)=>'<button data-route="'+esc(r)+'">'+esc(t)+'</button>'
};
test("fora do escopo e Helena não interceptam as telas",()=>{
  for(const route of ["inicio","caso/inventario","caso/capa","outro/0","outro/10","outro/1/extra"])
    assert.equal(view(route,{caseId:"helena"},h),null);
});
test("nove fichas preservam documentos e navegação próprios",()=>{
  const names=["Carlos Mota","Associação Vila Clara","Rita Campos","Pedro Alves","Lúcia Nunes","Ação penal","Ana Exemplo","José Exemplo","Mercado Exemplo"];
  names.forEach((name,i)=>{
    const html=view("outro/"+(i+1),{caseId:"helena"},h);
    assert.ok(html.includes(name));
    assert.match(html,/Documentos/);
    assert.match(html,/Próximo passo/);
    assert.match(html,/data-case="helena"/);
  });
});

test("prévia apresenta os atalhos das sessões e o recurso de Pedro",()=>{
  const sessions=["tv06","tv17","tv02","tv14","tv01","tv05","tv07","tv09","tv08"];
  sessions.forEach((session,i)=>{
    const html=view("outro/"+(i+1),{caseId:"helena"},h);
    assert.ok(html.includes('data-route="sessao/'+session+'"'));
    assert.equal(html.includes('data-route="escritorio/recursos"'),i===3);
    assert.doesNotMatch(html,/data-route="caso\/tribunal"/);
    assert.match(html,/data-case="helena"/);
  });
});

test("atalho de área usa a rota do catálogo e não inventa uma rota ausente",()=>{
  const previous=globalThis.DZTribunalViews;
  try {
    globalThis.DZTribunalViews={routes:[["area/bancario","Bancário"],["sessao/tv01","Consumidor"]]};
    assert.match(view("outro/1",{},h),/data-route="area\/bancario"/);
    assert.doesNotMatch(view("outro/3",{},h),/data-route="area\//);
  } finally {
    if (previous===undefined) delete globalThis.DZTribunalViews;
    else globalThis.DZTribunalViews=previous;
  }
});
test("inventário acompanha o caso ativo e não altera o estado",()=>{
  const s={caseId:"carlos",createdCases:[]}, before=JSON.stringify(s);
  assert.match(view("caso/inventario",s,h),/32 páginas não abriram/);
  assert.match(view("caso/capa",s,h),/Carlos Mota/);
  assert.equal(JSON.stringify(s),before);
  s.caseId="mercado";
  assert.match(view("caso/inventario",s,h),/Falta um mês/);
});
test("caso novo não herda documentos de Helena e escapa dados",()=>{
  const s={caseId:"novo-1",createdCases:[{id:"novo-1",row:["<Cliente> contra Ré","Civil","Revisar dados","Sem prazo","0 de 0","Meus"],tramitacao:"Vara <Cível>"}]};
  assert.match(view("caso/inventario",s,h),/Nenhum documento recebido/);
  assert.match(view("caso/capa",s,h),/&lt;Cliente&gt;/);
  assert.match(view("caso/capa",s,h),/Vara &lt;Cível&gt;/);
  s.caseId="novo-999";
  assert.equal(view("caso/inventario",s,h),null);
});
