# Acervo local de legislação brasileira

O programa instala o acervo público `dz23juridico/leis-do-brasil` em:

```text
<userData>/knowledge/leis-do-brasil/
├─ current.json
└─ snapshots/<commit>/
```

O download ocorre no processo principal do Electron, somente no aplicativo
empacotado ou no modo local. O fluxo:

1. usa um commit SHA-1 fixado e um URL HTTPS permitido do `codeload.github.com`;
2. baixa o tarball com limite de tamanho, timeout e SHA-256 fixado;
3. rejeita caminho absoluto, `..`, separador Windows, links e tipos TAR não
   regulares;
4. extrai atomicamente um snapshot por commit e grava `current.json`;
5. não executa arquivos do repositório e não bloqueia a abertura do programa se
   a rede estiver indisponível.

O caminho é passado ao backend local como `DZ23_LEGAL_KNOWLEDGE_DIR`. A busca
 jurídica ainda deve consumir esse diretório por um serviço de indexação/consulta
 homologado; o downloader não transforma texto em lei, não valida vigência e não
 substitui fonte oficial.

## Estado do repositório fixado

No commit atualmente fixado (`3d3b51d7f45f8b6f8e0b4891da1c811fead495a5`), o
repositório público contém somente o `LICENSE`. O manifesto registra
`contentStatus: "license-only"`. Quando o corpus de leis for publicado, o
commit e o SHA-256 devem ser atualizados juntos em
`src/local/legal-knowledge.cjs`, e o fluxo precisa ser retestado com o conteúdo
real antes de declarar a base local pronta para consulta.

## Consulta local

`src/local/legal-knowledge.cjs` também oferece uma consulta limitada ao
snapshot validado. Ela lê somente arquivos textuais (`.txt`, `.md`, `.json` e
`.html`), impõe limites de arquivos, bytes, resultados e tamanho do termo, e
retorna `unavailable/corpus_not_available` enquanto o manifesto estiver em
`license-only`. Não há fallback silencioso nem citação confirmada: a camada de
 interface deve mostrar que a base está indisponível e exigir fonte avaliada
 separadamente.

O app expõe a consulta somente leitura por
`window.mikeDesktop.legalKnowledge.search(termo)` quando está em modo local.
A ponte é autorizada no processo principal apenas para a janela principal cuja
origem seja exatamente o frontend local (`http://localhost:42815` neste build).
Servidores remotos, popups e páginas do shell recebem `unavailable`.

A resposta contém apenas estado, snippets textuais e caminhos relativos ao
snapshot. A ponte limita cada janela a 30 consultas por minuto e nunca devolve
o caminho absoluto do acervo. A consulta continua indisponível enquanto o
repositório fixado contiver somente `LICENSE`.
