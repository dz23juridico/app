import test from "node:test";
import assert from "node:assert/strict";
import view from "./case-list-fidelity.js";

const esc = x => String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const h = {
  esc, title:(a,b,c="")=>a+" "+b+" "+c, box:(a,b)=>a+b,
  table:(a,b)=>a.join(" ")+b.map(r=>r.join(" ")).join(" "),
  go:(r,t)=>'<button data-route="'+r+'">'+t+'</button>',
  act:(a,t)=>'<button data-action="'+a+'">'+t+'</button>'
};
const state = () => ({route:"casos",filter:"Todos",caseId:"helena",createdCases:[],
  draft:{cliente:"Helena Duarte",parte:"Loja Norte Eletro",area:"Consumidor",relato:"Relato"}});
test("fora das três telas retorna null sem modificar o estado",()=>{
  const s=state(), before=JSON.stringify(s);
  for(const r of ["inicio","caso/documentos","outro/0","outro/10","outro/1/extra","config/perfil"])
    assert.equal(view(r,s,h),null);
  assert.equal(JSON.stringify(s),before);
});
test("lista contém os dez casos e filtros preservam a navegação",()=>{
  const s=state(), all=view("casos",s,h);
  for(const id of ["helena","carlos","vila","rita","pedro","lucia","penal","ana","jose","mercado"])
    assert.ok(all.includes('data-case="'+id+'"'));
  assert.match(all,/data-route="novo"/);
  s.filter="Lendo os autos";
  const reading=view("casos",s,h);
  assert.match(reading,/data-case="vila"/);
  assert.doesNotMatch(reading,/data-case="helena"/);
  s.filter="Meus";
  assert.match(view("casos",s,h),/data-case="ana"/);
  assert.doesNotMatch(view("casos",s,h),/data-case="pedro"/);
});
test("casos criados entram na lista sem alterar o contrato",()=>{
  const s=state();
  s.createdCases.push({id:"novo-1",row:["<Cliente> contra Ré","Civil","Revisar dados","Sem prazo","0 de 0","Meus"]});
  const before=JSON.stringify(s), html=view("casos",s,h);
  assert.match(html,/data-case="novo-1"/);
  assert.match(html,/&lt;Cliente&gt;/);
  assert.equal(JSON.stringify(s),before);
  s.filter="Com prazo";
  assert.doesNotMatch(view("casos",s,h),/data-case="novo-1"/);
});
test("novo caso preserva rascunho e ações do renderer",()=>{
  const s=state(); s.draft.cliente='Ana "A" <B>';
  const html=view("novo",s,h);
  assert.match(html,/Ana &quot;A&quot; &lt;B&gt;/);
  for(const name of ["cliente","parte","area","relato"]) assert.ok(html.includes('name="'+name+'"'));
  assert.match(html,/type="file" multiple hidden data-case-file-input/);
  assert.match(html,/Nenhum arquivo selecionado/);
  assert.match(html,/Nenhum conteúdo é lido ou enviado/);
  assert.match(html,/data-action="create-case"/);
  assert.doesNotMatch(html,/data-action="(?:documents|drive)"/);
});
test("seleção local, pausa, retomada e remoção não leem conteúdo",()=>{
  const s=state(); s.route="novo";
  const events=new Map(), list={innerHTML:""}, el={
    addEventListener:(k,v)=>events.set(k,v),
    removeEventListener:(k,v)=>{if(events.get(k)===v)events.delete(k);},
    querySelector:()=>list
  };
  const unbind=view.bind(el,s);
  const file={name:'<autos>.pdf',get arrayBuffer(){throw Error("leitura proibida");},
    get stream(){throw Error("leitura proibida");},get text(){throw Error("leitura proibida");}};
  const input={files:[file,file],value:"local",matches:q=>q==='[data-case-file-input]'};
  events.get("change")({type:"change",target:input});
  assert.equal(input.value,"");
  assert.deepEqual(s.draft.localFiles,[{id:1,name:file.name,paused:false},{id:2,name:file.name,paused:false}]);
  assert.match(list.innerHTML,/&lt;autos&gt;\.pdf/);
  assert.match(view("novo",s,h),/Selecionado · simulação em andamento/);
  const click=(kind,id)=>events.get("click")({target:{closest:q=>q===`[data-case-file-${kind}]` ?
    {dataset:{[kind==="toggle"?"caseFileToggle":"caseFileRemove"]:String(id)}} : null}});
  click("toggle",1); assert.match(list.innerHTML,/Simulação pausada/);
  assert.match(list.innerHTML,/Retomar simulação/);
  click("toggle",1); assert.equal(s.draft.localFiles[0].paused,false);
  click("remove",1); assert.equal(s.draft.localFiles[0].id,2);
  click("remove",2); assert.match(list.innerHTML,/Nenhum arquivo selecionado/);
  unbind(); assert.equal(events.size,0);
});
test("cada outro caso mostra documentos e encaminhamentos próprios",()=>{
  const sessions=["tv06","tv17","tv02","tv14","tv01","tv05","tv07","tv09","tv08"];
  sessions.forEach((session,i)=>{
    const html=view("outro/"+(i+1),state(),h);
    assert.match(html,/Documentos/);
    assert.ok(html.includes('data-route="sessao/'+session+'"'));
    assert.match(html,/data-case="helena"/);
  });
  assert.match(view("outro/6",state(),h),/Juntada fora do prazo/);
});
test("bind opcional sincroniza área somente no formulário e pode ser removido",()=>{
  const s=state(), events=new Map(), el={
    addEventListener:(k,v)=>events.set(k,v),removeEventListener:(k,v)=>{if(events.get(k)===v)events.delete(k);}
  };
  const unbind=view.bind(el,s), target={name:"area",value:"Civil",matches:()=>true};
  events.get("change")({target}); assert.equal(s.draft.area,"Consumidor");
  s.route="novo"; events.get("change")({target}); assert.equal(s.draft.area,"Civil");
  unbind(); assert.equal(events.size,0);
});
test("Onde tramita é editável, preservado no rascunho e associado ao caso criado", async()=>{
  const s=state(), events=new Map(), el={
    addEventListener:(k,v)=>events.set(k,v),
    removeEventListener:(k,v)=>{if(events.get(k)===v)events.delete(k);}
  };
  const unbind=view.bind(el,s);
  s.route="novo";
  assert.match(view("novo",s,h),/Onde tramita/);
  assert.match(view("novo",s,h),/name="tramitacao" value="Juizado especial cível"/);
  events.get("input")({target:{name:"tramitacao",value:"Vara <Cível>",matches:()=>false}});
  assert.match(view("novo",s,h),/Vara &lt;Cível&gt;/);
  events.get("click")({target:{closest:q=>q==='[data-action="create-case"]' ? true : null}});
  s.createdCases.push({id:"novo-1",row:["A contra B","Civil","Revisar","Sem prazo","0 de 0","Meus"]});
  s.route="caso/inventario";
  await Promise.resolve();
  assert.equal(s.createdCases[0].tramitacao,"Vara <Cível>");
  assert.equal(s.createdCases[0].responsavel,"Marina Reis");
  unbind(); assert.equal(events.size,0);
});

test("lista segue as colunas da prévia e mantém acesso a encerrados",()=>{
  const s=state();
  s.createdCases.push({id:"fechado",responsavel:"Rafael Lima",
    row:["Caso encerrado","Civil","Arquivado","Sem prazo","10 de 10","Encerrados"]});
  const all=view("casos",s,h);
  assert.doesNotMatch(all,/Responsável|Ver o que fazer/);
  assert.match(all,/data-filter="Encerrados"/);
  s.filter="Encerrados";
  const closed=view("casos",s,h);
  assert.match(closed,/data-case="fechado"/);
  assert.doesNotMatch(closed,/data-case="helena"/);
  s.filter="Meus";
  assert.doesNotMatch(view("casos",s,h),/data-case="fechado"/);
  s.createdCases=[];
  s.filter="Encerrados";
  assert.match(view("casos",s,h),/Nenhum caso neste filtro/);
});

test("prazo usa o campo de prazo, inclusive datas, e exclui casos sem prazo",()=>{
  const s=state();
  s.createdCases.push({id:"data",row:["Data marcada","Civil","Revisar","24/03","0 de 0","Meus"]},
    {id:"vazio",row:["Sem data","Civil","Revisar"," ","0 de 0","Meus"]});
  s.filter="Com prazo";
  const html=view("casos",s,h);
  for(const id of ["lucia","ana","data","helena"]) assert.ok(html.includes('data-case="'+id+'"'));
  for(const id of ["vila","vazio"]) assert.ok(!html.includes('data-case="'+id+'"'));
});

test("Drive simulado permite escolher e preserva somente metadados na criação",async()=>{
  const s=state(); s.route="novo";
  const events=new Map(), list={innerHTML:""}, picker={innerHTML:""}, el={
    addEventListener:(k,v)=>events.set(k,v),removeEventListener:(k,v)=>{if(events.get(k)===v)events.delete(k);},
    querySelector:q=>q==='[data-case-drive-picker]' ? picker : list
  };
  const unbind=view.bind(el,s);
  const click=(selector,index)=>events.get("click")({target:{closest:q=>q===selector ?
    {dataset:{caseDrivePick:String(index)}} : null}});
  click('[data-case-drive-open]');
  assert.match(picker.innerHTML,/O programa só enxerga o que você escolher aqui/);
  assert.match(picker.innerHTML,/Provas da cliente.pdf/);
  assert.match(picker.innerHTML,/Conversas com a loja.pdf/);
  click('[data-case-drive-pick]',1);
  assert.deepEqual(s.draft.localFiles,[{id:1,name:"Conversas com a loja.pdf",paused:false}]);
  assert.match(list.innerHTML,/Conversas com a loja.pdf/);
  s.draft.localFiles[0].paused=true;
  s.draft.tramitacao="Vara Cível";
  click('[data-action="create-case"]');
  s.createdCases.push({id:"novo-1",row:[]});
  s.draft={};
  await Promise.resolve();
  assert.deepEqual(s.createdCases[0].files,[{name:"Conversas com a loja.pdf",paused:true}]);
  assert.equal(s.createdCases[0].tramitacao,"Vara Cível");
  unbind();
});

test("contrato do renderer preserva os metadados fornecidos",async()=>{
  const s=state(); s.route="novo";
  const events=new Map(), el={addEventListener:(k,v)=>events.set(k,v),removeEventListener:()=>{}};
  view.bind(el,s);
  events.get("click")({target:{closest:q=>q==='[data-action="create-case"]' ? true : null}});
  const files=[{name:"autos.pdf",paused:false}];
  s.createdCases.push({id:"novo-1",row:[],files,tramitacao:"Juízo"});
  await Promise.resolve();
  assert.equal(s.createdCases[0].files,files);
});

test("seletor de arquivos abre pelo botão acessível",()=>{
  const s=state(); s.route="novo";
  const events=new Map(); let clicked=0;
  const el={addEventListener:(k,v)=>events.set(k,v),removeEventListener:()=>{},
    querySelector:q=>q==="[data-case-file-input]" ? {click:()=>clicked++} : null};
  view.bind(el,s);
  events.get("click")({target:{closest:q=>q==="[data-case-file-choose]" ? true : null}});
  assert.equal(clicked,1);
  assert.match(view("novo",s,h),/data-case-file-choose/);
});
