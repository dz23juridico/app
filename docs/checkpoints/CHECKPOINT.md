# CHECKPOINT — DZ23 Jurídico.IA

**Produto inteiro:** percentual indisponível até a AP-10. **Etapa atual:** 0, programa abrindo no Windows (G-BASE).
**Fatia atual:** AP-11 (idioma da casca e inicialização). AP-00 integrada em fase/app no SHA 325afbb, CI verde; AP-02 verificada localmente/CI, e as revisões formais de AP-03/AP-04 continuam pendentes.

Uma linha por fatia. Detalhe fica no PR. Símbolos: ⬜ não começou · 🌗 em andamento · ✅ pronta · ⚠️ atenção · ❌ falhou · 🟣 espera o dono.

| Fatia | Estado | Evidência (comando, resultado e commit) | Revisões |
|---|---|---|---|
| AP-00 Conferir a pasta | ✅ integrada | [PR #23](https://github.com/LMPrado-DZ23/juridico-ai/pull/23), SHA `325afbb`; CI verde: 42 unitários e 66 integrações PostgreSQL aprovados. | Qwen aprovado; Gibbs independente sem achados no diff; CI confirmado no SHA. Aguarda Antigravity (duas tentativas sem parecer); G-BASE aberto. |
| AP-01 Importar base | ✅ integrada | [PR #26](https://github.com/LMPrado-DZ23/juridico-ai/pull/26), SHA `b5bf2da`; CI verde: 20 testes do verificador, 42 unitários, 66 integrações PostgreSQL e 8 verificações do plano. Cópia `08d2995` idêntica; 2.997 arquivos e modos conferidos. Scanner bruto exit 1: somente 16 ocorrências da base documentadas na triagem. | Qwen aprovado; Boole independente sem achados pendentes. Antigravity: duas tentativas sem parecer. Integração provisória autorizada; aguarda Antigravity e revisão do Claude. G-BASE aberto. |
| AP-02 Serviços Windows | 🌗 | Serviços nativos executados em quatro ciclos reais locais com PG/GoTrue/PostgREST, reinício, persistência, recusa de rede e limpeza confirmados; testes nativos/runtime PASS localmente. A casca visual, os dados locais e os textos da interface foram reidentificados para DZ23; Electron abriu com `DZ23 Jurídico.IA — Área de trabalho`; frontend `/dz23` respondeu HTTP 200. Build frontend PASS, lint focal PASS e bateria focal 39/39 PASS no SHA de trabalho `5a43707` mais a correção textual local. O CI Windows `52472098787` concluiu failure na prova dos serviços reais porque `postgres` terminou com exit 1 após o smoke; G-BASE permanece aberto. | Carver fechou RET-01/02/03 após correção; Qwen fora da rotação e revisão substituta inválida; Antigravity teve duas tentativas sem parecer; Claude pendente. Ainda não é aceite do portão. |
| AP-03 Saída externa fechada | 🌗 em andamento | Bloqueio server-side de pesquisa web, MCP, CourtListener, Google Drive/Workspace/Gmail/Calendar e federação corporativa no primeiro desktop; execução aprovada, chamadas diretas, jobs, preferências e runtime também são fechados. Suíte nativa local: 95 PASS, 5 skips previstos, 0 falhas. Backend gate final `52504543892` PASS no SHA `29369ca`; Windows `52503056942` PASS no commit desktop `68a8be6`. | Reteste independente focal PASS sem novos achados; Qwen, Antigravity e Claude do portão ainda pendentes. |
| AP-04 Marca e instalador Windows | 🌗 em andamento | `npm.cmd test --prefix programa/desktop` PASS: 95 aprovados, 5 skips previstos, 0 falhas; `node --check` do auditor e `git diff --check` PASS; `npm.cmd run dist:win --prefix programa/desktop` PASS e gerou `DZ23 Jurídico.IA Setup 0.1.0.exe` (112.531.845 bytes); auditoria de marca PASS. PR #32: API, Plano/GOAL, serviços nativos Windows e `windows-desktop` verdes (runs `52509982108`, `52509982217`, `52509982202`; runs equivalentes do push também verdes). | Qwen, Antigravity e Claude: NOT_VERIFIED. Revisão multiagente somente leitura foi iniciada, mas não devolveu parecer nesta execução. AP-04 aguarda revisão formal; não homologa nem integra. |
| AP-11 Idioma da casca e inicialização | 🌗 em andamento | Mensagens visíveis do menu de links, login automático, boot local, banco, autenticação, API de dados e migrações traduzidas para pt-BR; IDs IPC e contratos técnicos preservados. `node --check` nos módulos alterados, `git diff --check` e suíte desktop PASS: 95 aprovados, 5 skips previstos, 0 falhas. PR #33: API, Plano/GOAL e `windows-desktop` PASS; Serviços nativos Windows ainda pendente. | Revisão multiagente somente leitura foi iniciada duas vezes e não devolveu parecer: NOT_VERIFIED. Qwen, Antigravity e Claude formais ainda pendentes; não homologa. |

## Portões

| G-BASE | G-APP-1 | G-APP-2 | G-DESK | G-LOCAL-1 | G-APP-3 |
|---|---|---|---|---|---|
| ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |

## Esperando o dono

| Item | Trava | Pedido em |
|---|---|---|
| Proteger a `main` no GitHub | Recomendado já | |

## Adendo autorizado durante a AP-01

O dono autorizou RQ-139 (papel timbrado), MUST G-APP-3, AP-80b S após AP-80, somente Etapa 4. Registro exclusivamente documental no [PR #24](https://github.com/LMPrado-DZ23/juridico-ai/pull/24), branch `fatia/adendo-papel-timbrado`, commit `f7540d9`. Não antecipar implementação; não copiar código da prévia para o produto; manter Mike adaptado no Windows. O PR ainda depende de revisões antes de integrar. A construção segue na AP-01; nenhuma nova fatia de construção iniciada.

## Previsão revisada por dia

Em cada checkpoint, informar data da avaliação, percentual oficial com numerador/denominador e SHA, estimativa de dias corridos restantes para a missão inteira e para o próximo portão, confiança e principal risco. Recalcular com avanço e dependências reais, sem descontar dias automaticamente. Uma estimativa parcial nunca será apresentada como prazo do projeto inteiro.

Avaliação de 29/12/2026: percentual oficial indisponível até AP-10; dias corridos restantes para a missão inteira ainda não estimáveis. A referência vigente do plano é 10 dias de trabalho [H] para a Etapa 0; não foi convertida automaticamente em prazo corrido. Risco principal atualizado: smoke PostgreSQL falhando somente no Hosted Runner, revisões obrigatórias, integração do núcleo e diferença de hash entre builds ainda pendentes. A próxima estimativa deve usar a matriz AP-10 e o resultado da prova Windows.

Checkpoint de casca DZ23 — 29/12/2026: commit `a574336` enviado para `fatia/ap-02-servicos-windows`. Foram reidentificados nome, menus, telas de conexão/arquivos, navegação, marcas, mensagens e links visíveis do produto. Typecheck e lint focal passaram (exit 0); testes focais de sidebar passaram (44/44); testes nativos/runtime passaram (67/67). Build de produção do frontend ficou `NOT_VERIFIED` após consumir mais de 1,8 GB e ser interrompido; o backend local não estava ativo e a sessão retornou 503 em `127.0.0.1:3001`. A pasta `.runtime-dz23` é estado local não versionado.

Checkpoint de textos e E2E da casca — 29/12/2026: conexão, arquivos, menu e helpers E2E foram alinhados à marca DZ23, sem renomear canais IPC nem variáveis técnicas de compatibilidade. `node --check` passou nos quatro arquivos alterados e os testes nativos focais passaram 55/55 no SHA local. O instalador ainda não foi gerado nesta fatia.

Checkpoint de dados locais — 29/12/2026: novas instalações usam `DZ23 Jurídico.IA` como pasta de dados e de arquivos salvos. A pasta legada `Mike` só é reutilizada quando já existe e a pasta DZ23 ainda não existe; não há cópia ou remoção automática. Testes de arquivo, runtime e serviços passaram 64/64; `node --check` do host Electron passou.

Checkpoint de reidentificação completa — 29/12/2026: textos visíveis de cadastro, configuração, suporte, onboarding, modelos, aparência, preferências, assistente e habilidades foram alterados para DZ23. `pnpm exec next build` PASS (exit 0; TypeScript e 48 rotas), ESLint focal PASS (exit 0) e testes focais PASS (6 arquivos, 39 testes). Contratos técnicos de compatibilidade foram preservados. O CI Windows `52472098787` terminou failure no smoke PostgreSQL; não declarar G-BASE fechado.

Checkpoint de telas internas — 29/12/2026: logo principal e textos visíveis de memória, modelos, personalização, exportação, MFA, playbooks, conectores, pesquisa web, Google Drive, habilidades, colunas, timeline e documento sintético foram reidentificados para DZ23. Typecheck PASS, build PASS com 48 rotas e casos diretamente afetados PASS (4 arquivos, 5 testes selecionados). Restam apenas identificadores técnicos, chaves de migração, comentários e referências upstream fora da camada visual. O CI Windows continua não verde por falha do smoke PostgreSQL.

## Checkpoint de identidade residual — 29/12/2026

O cabeçalho do suplemento Word passou a renderizar o escudo DZ23; o remetente local do Supabase agora é `suporte@dz23juridico.com.br`/`DZ23 Jurídico.IA`; e o erro de modelo inválido do backend foi traduzido para a identidade DZ23. `git diff --check`, `node --check programa/word-addin/webpack.config.js` e a suíte nativa focal (38/38) passaram no worktree. Os contratos técnicos da base permanecem preservados. Percentual oficial: indisponível até AP-10. G-BASE continua aberto porque o CI Windows ainda não comprovou a subida do PostgreSQL.

## Decisão de aceleração registrada

[PR #25](https://github.com/LMPrado-DZ23/juridico-ai/pull/25), SHA `7a98e76`, somente documentação: GOAL §§4, 5 e 9. Check do plano 8/8 e CI verde no run 52421450239. PR aguarda revisões formais, sem integração. A decisão direta do dono já aplicada à AP-00: [PR #23](https://github.com/LMPrado-DZ23/juridico-ai/pull/23) mesclado por fast-forward e enviado à fase/app no SHA `325afbb`. Main preservada. Uma fatia integrada neste ciclo; amostra insuficiente para projeção por dez fatias. AP-10: extrator em worktree separado com 27 testes reexecutados pelo orquestrador e aprovados; não equivale a matriz completa nem percentual.

AP-01: Qwen terceira rodada no código `7236aa4` aprovado (exit 0), com um achado médio e observações baixas a tratar; segunda tentativa Antigravity também terminou sem parecer por timeout de 180s. Revisão substituta independente em andamento, sem integração da AP-01. AP-21 e AP-30 em reconhecimento somente leitura, sem construção sobre a base.

## Checkpoint de integração AP-01 — 28/12/2026 (29/12 UTC)

PR #26 integrado por fast-forward e enviado à fase/app em `b5bf2da`; main preservada. Duas fatias integradas neste ciclo (AP-00 e AP-01); a amostra de dez ainda não foi atingida. Percentual oficial indisponível até AP-10. Prazo total restante ainda não calculável com evidência; referência de 10 dias de trabalho [H] para a Etapa 0 completa, sem equivalência a dias restantes. Principal risco: serviços nativos e instalação Windows ainda não demonstrados. Próximo passo: AP-02, reaproveitando o supervisor e o bootstrap da base. AP-10 (extrator/projeção), AP-21a (documentos) e AP-30a (filas) seguem em worktrees separados, sem construção de funções sobre a base antes do G-BASE. Os registros acima anteriores a este checkpoint preservam o histórico; não representam o estado atual das revisões.

AP-21a integrada em `b53a127`, PR #28, CI verde nos runs 52427684231/52427689368. Preparação documental de fontes e rastreabilidade: Qwen aprovado em 6c05c76 e Carver independente sem achados; 43 links locais conferidos. Aguarda Antigravity (duas tentativas sem parecer) e revisão do Claude. Não fecha AP-21 nem portão. Três fatias/subfatias integradas no ciclo; percentual oficial indisponível até AP-10 e prazo total ainda não calculável.

## Checkpoint de identidade local e comunicação — 29/12/2026

O passe final também trocou referências exibidas pelo runtime local: remetente SMTP para `DZ23 Jurídico.IA`, status de inicialização para português/DZ23, mensagens de erro de skills e identidade sintética de convidado para `convidado@dz23.local`/issuer `dz23-local`. Contratos técnicos (`public.mike_*`, canais `mike:*`, `MIKE_*` e `window.mikeDesktop`) permaneceram sem alteração para não quebrar a adaptação do Mike. `git diff --check` e `node --check` nos três módulos JavaScript alterados passaram (exit 0). O teste isolado de login foi iniciado, mas não concluiu no ambiente local e não foi contado como PASS. O CI `52476049561` segue em execução na compilação do GoTrue/listener; a prova dos serviços reais ainda está pendente.

Reteste da identidade local: `npm.cmd test --prefix programa/desktop` PASS, 95 testes aprovados, 5 ignorados por dependências específicas de macOS/artefatos não baixados, 0 falhas (exit 0). As duas expectativas quebradas pela tradução das mensagens de skills foram atualizadas para os textos DZ23 e passaram no reteste.

Checkpoint de metadados de pacote — 29/12/2026: os nomes de pacote e lockfiles de programa, frontend, backend, desktop e Word add-in foram alinhados a `dz23-juridico-*`; os escopos técnicos `@mike/*` não foram renomeados. JSON dos dez manifestos/lockfiles e `git diff --check` passaram (exit 0). Commit enviado: `b1ee7b5`. O novo CI nativo Windows `52478723772` e o Backend gates `52478723880` estão em execução.

Checkpoint de identidade do instalador — 29/12/2026: o ícone ativo do desktop foi substituído pelo escudo DZ23, o renderizador passou a usar `icon-dz23.html`, o PNG foi regenerado e a configuração de release deixou de usar `MikeOSS`/`com.openlegalproducts.mike`. A imagem gerada foi inspecionada; assinatura e instalador final continuam pendentes das etapas AP-04/AP-71.

Checkpoint AP-04 — 29/12/2026: a casca de conexão/arquivo/boot passou a declarar `pt-BR` e o estado de conexão visível foi traduzido para “Conectando…”; o menu já aponta para o GitHub e para `https://dz23juridico.com.br/ajuda`. Foi criado o auditor `programa/desktop/scripts/dz23/brand-audit.mjs`, limitado às superfícies visíveis e aos metadados do pacote, preservando IDs técnicos `mike:*`/`MIKE_*` por compatibilidade. O workflow `.github/workflows/windows-desktop.yml` instala, testa, empacota o NSIS e audita o instalador no Windows. Evidência local: suíte 95/100 PASS com 5 skips previstos, build NSIS PASS, auditor PASS e `git diff --check` PASS. CI e revisões formais ainda não executados. Percentual oficial: indisponível até AP-10; dias corridos restantes não estimáveis. Referência vigente: 10 dias de trabalho [H] para a Etapa 0. Risco principal: CI/ambiente Windows e cobertura restante de marca/idioma fora da casca; AP-11 é a varredura integral de português.

Resultado CI do PR #32 — 29/12/2026: os checks API, Plano/GOAL, Serviços nativos Windows e `windows-desktop` passaram no push e no evento de pull request. O instalador foi gerado e auditado no runner. Isso comprova CI verde da fatia, não homologação: Qwen, Antigravity e Claude ainda não emitiram parecer formal.

Checkpoint AP-11 — 29/12/2026: foi feita a varredura da casca de execução por textos visíveis em inglês. A mensagem de validação de “abrir ao entrar”, o menu contextual de links, a tela de acesso a arquivos, os estados de inicialização dos serviços locais e as mensagens do esquema/migrações foram traduzidos para português do Brasil. Comentários, nomes técnicos, variáveis de compatibilidade e strings de protocolo não foram alterados. A primeira execução encontrou duas expectativas de teste ainda em inglês; ambas foram atualizadas e o reteste final passou 95/100 com 5 skips previstos. Percentual oficial: indisponível até AP-10; dias corridos restantes não estimáveis. Risco: a varredura não cobre o frontend web nem todos os textos do programa fora da casca; a revisão visual integral continua necessária.

Registro de disponibilidade dos revisores — 29/12/2026: a verificação explícita de `qwen-code:qwen3.8-flash` retornou `authentication_failed` em 27 ms, sem retentativa automática. O inventário confirma um conector separado `qwen_token_plan:qwen3.8-max`, mas ele não comprova o modelo solicitado. Antigravity não aparece no inventário de provedores nem nas ferramentas desta sessão. Portanto, Qwen Flash e Antigravity permanecem sem parecer válido; isso não é aprovação nem falha do código da AP-11.

Diagnóstico do runner Windows: o run `52487383667` revelou que o PostgreSQL recusava o token elevado, com a mensagem de segurança sobre usuário não privilegiado. O primeiro wrapper com `runas /trustlevel:0x20000` iniciou o processo restrito, mas retornou antes do filho e o job encerrou o processo órfão por não aguardar o status. O workflow agora aguarda explicitamente até 120 segundos; o novo run ainda precisa provar o smoke.

O run `52489786488` também não devolveu status dentro de 120 segundos e o runner encerrou o processo órfão. O próximo wrapper explicita `call` e registra um marcador de início, para separar falha de invocação de processo restrito travado. G-BASE permanece aberto.

O run `52490997457` confirmou `wrapper=started`, mas o Node não encerrou em 120 segundos sob o token restrito. O workflow agora imprime a saída sanitizada acumulada antes do timeout para localizar a espera; G-BASE permanece aberto.

Checkpoint de diagnóstico da saída não classificada — 29/12/2026: o smoke passou a preservar apenas uma linha sanitizada da saída do processo, com caminhos, URLs, e-mails e identificadores mascarados. Saída sem categoria recebe `unclassified_output` e bloqueia retry automático. O teste de regressão não encontrou valores sensíveis na saída; a suíte nativa focal permaneceu em 38/38 PASS. A causa do PostgreSQL aguarda o próximo run Windows.

Checkpoint de reidentificação do add-in Word — 29/12/2026: manifest, títulos, nome do provedor, logo, aviso fora do Word e mensagens visíveis de autenticação, conversa, skills, playbooks, ações rápidas, configurações e edição foram alinhados a DZ23 Jurídico.IA. XML do manifest PASS, `node --check` do host PASS e `npm.cmd run test:server --prefix programa/word-addin` PASS (4/4). O `typecheck` do add-in ficou NOT_VERIFIED porque o checkout não tem `tsc` instalado e não foi instalada dependência nova. Chaves de storage, imports `@mike/*`, identificadores internos e canais de compatibilidade permanecem preservados.

Resultado CI Windows do SHA `b1ee7b5` — run `52478723772`: preparação dos pacotes PASS, compilação do GoTrue/listener PASS, smoke dos serviços FAIL após 3 tentativas. Evidência sanitizada: `initdb` encerrou com `exitCode=0`; `postgres` encerrou com `exitCode=1`, 276 bytes de saída sem categoria reconhecida; portas estavam livres antes da inicialização e a limpeza foi concluída. Não há causa raiz comprovada no log público, portanto não houve ajuste especulativo; G-BASE permanece aberto.

Checkpoint de marca compartilhada — 29/12/2026: a camada comum de erros e os catálogos de componentes deixaram de exibir a marca legada em mensagens de conexão, indisponibilidade, suporte e endereço de atendimento. O endereço usado pelo produto agora é `suporte@dz23juridico.com.br`; identificadores técnicos da base (`@mike/*`, canais IPC, chaves de armazenamento e APIs internas) foram preservados. Foram atualizados 23 arquivos entre fonte, testes e stories. `git diff --check` PASS; bateria focal frontend PASS no arquivo de regressão da chave de API (11/11); a rodada ampliada passou 15/16 arquivos e 119/122 testes antes da correção das três expectativas da mesma tela, que foram retestadas em 11/11. Typecheck frontend PASS (exit 0); build de produção PASS (exit 0; 48 rotas). Varredura das superfícies de fonte não encontrou mais `Mike` em mensagens visíveis ou `support@mikeoss.com`. A alteração ainda não foi integrada; aguarda revisão e novo CI. Percentual oficial continua indisponível até AP-10; G-BASE permanece aberto pelo smoke Windows do PostgreSQL.

Resultado do CI do diagnóstico sanitizado — SHA `6bd4fa16bfe562c3f0f0a94b4fcf6074ab89c645`: `Backend gates` run `52483035645` PASS; `Serviços nativos Windows` run `52483035582` FAIL somente na etapa do smoke. Preparação dos pacotes, testes de ciclo de vida e compilação do GoTrue PASS. O PostgreSQL terminou com `exitCode=1` em três tentativas, 276 bytes de saída sem categoria conhecida; a limpeza foi concluída. Nenhuma causa raiz foi comprovada e nenhum parâmetro de inicialização foi trocado por hipótese. AP-02/G-BASE continuam abertos.

Checkpoint AP-02 — 29/12/2026: o runner Windows não expunha `Get-NetTCPConnection`, embora o PostgreSQL tivesse anunciado prontidão. A checagem de ownership recebeu fallback nativo para `netstat -ano`, exigindo simultaneamente listener IPv4 em `127.0.0.1`, porta exata e PID do processo iniciado. Commit `3121835`; suíte nativa local 38/38 PASS, `node --check` PASS e `git diff --check` PASS. CI Windows run `52497185946` PASS em todas as etapas; Backend gates run `52497185952` PASS. AP-02 está verificada no CI; fechamento do G-BASE ainda depende de AP-03, AP-04, AP-05, AP-06 e abertura pelo dono.

## Checkpoint AP-12 — 29/12/2026

Foi criado o gate `audit:terms` para a RQ-14/AP-12. A lista versionada em `programa/desktop/scripts/dz23/termos-proibidos-visiveis.json` contém os sete termos técnicos proibidos pelo GOAL (`tenant`, `backend`, `endpoint`, `payload`, `BLOQUEADO_POR_BACKEND`, `fail-closed`, `mock`). O auditor inspeciona textos visíveis candidatos na casca Electron, `frontend/src`, `word-addin/src` e `docs/plano/telas/Estados.html`, ignorando comentários, scripts/estilos HTML, dependências e artefatos de build. O workflow Windows executa o gate antes do empacotamento.

Evidência local no worktree `fatia/ap-12-estados` (SHA anterior `ef31611`, alterações ainda não commitadas): `node --check programa/desktop/scripts/dz23/user-facing-terms-audit.mjs` PASS; `npm.cmd run audit:terms --prefix programa/desktop` PASS (`AUDITORIA_TERMOS_VISIVEIS: PASS (7 termos, 4 raízes)`); `npm.cmd test --prefix programa/desktop` PASS (95 aprovados, 0 falhas, 5 skips previstos); `git diff --check` PASS. A cobertura é de superfícies/textos candidatos e não equivale a prova de ausência em toda string dinâmica ou em runtime não exercitado; homologação, CI e revisões independentes continuam pendentes.

Percentual oficial: indisponível até AP-10, sem numerador/denominador válido neste checkpoint. Estimativa: a referência vigente do GOAL é 10 dias de trabalho [H] para a Etapa 0; dias restantes da missão e do próximo portão ainda não são estimáveis com evidência suficiente. Riscos principais: revisão formal Qwen/Claude em andamento, Antigravity indisponível nesta sessão e portões anteriores ainda abertos.

Correção adicional motivada pela revisão independente do Claude do PR #33: a asserção de idempotência em `upgrade.test.js` agora usa o prefixo traduzido `Aplicando`; `Add to Dictionary` foi traduzido para `Adicionar ao dicionário`; e a mensagem de falha de preferência de inicialização ficou neutra, sem referência exclusiva a macOS. O reteste deve ser contado somente após a nova execução local e do CI do PR #34.

## Checkpoint AP-13 — 29/12/2026

A navegação herdada foi restringida ao escopo liberado da missão. `ide`, `history`, `skills`, `playbooks`, `tabular-reviews` e revisões tabulares dentro de um caso não aparecem no menu. Acessar diretamente uma dessas rotas agora mostra somente a tela `Em planejamento`, sem simulação de função. A regra foi centralizada em `programa/frontend/src/app/lib/missionRoutes.ts` e aplicada tanto ao menu quanto ao layout autenticado.

Evidência local: `npm.cmd test --prefix programa/frontend -- src/app/lib/missionRoutes.test.ts` PASS (14 testes); `npm.cmd run typecheck --prefix programa/frontend` PASS; `git diff --check` pendente até o commit desta fatia. O lint focal do frontend encontrou um erro preexistente em `AppSidebar.tsx:291` (`react-hooks/set-state-in-effect`, em lógica já existente de carregamento de projetos), não causado pelo gate de AP-13; o novo helper não apresentou erro isoladamente. Homologação visual/E2E ainda pendente.

Percentual oficial: indisponível até AP-10, sem numerador/denominador válido. Estimativa da missão: dias restantes não estimáveis; referência vigente de 10 dias úteis [H] para a Etapa 0. Risco principal: o gate AP-13 ainda precisa de CI e revisão independente, e o erro preexistente de lint impede declarar lint focal completo.

Revisão alternativa da AP-13: Gemini CLI foi executado em modo somente leitura, mas não conseguiu chamar o provedor por HTTP 402 (`RESOURCE_EXHAUSTED`, créditos pré-pagos esgotados). Qwen também não retornou parecer antes do timeout; Antigravity não está disponível nesta sessão. A AP-13 permanece IMPLEMENTED/LOCAL_VERIFIED, não homologada.

CI da AP-13 no SHA `e6cb70d`: `Backend gates` e `Plano e GOAL` PASS no run `52519142666`. A verificação de CI comprova os gates executados pelo workflow, mas não substitui a revisão independente nem a homologação visual/E2E.

## Checkpoint AP-14 — 29/12/2026

O contrato compartilhado `@dz23/contracts` foi ampliado para os formatos reais já expostos pelo backend de casos, inventário e uploads multipart: criação/atualização/listagem/detalhe de caso, inventário de arquivos e páginas, criação/retomada de upload, partes, presign, reconciliação e conclusão. Os schemas usam objetos estritos; `tenant_id` não faz parte do contrato de criação de caso e a validação de hash de parte exige SHA-256 hexadecimal de 64 caracteres. A dependência local foi declarada em `programa/frontend/package.json` e o Vitest/TypeScript foi configurado para resolver `zod` a partir da dependência da aplicação.

Evidências locais no worktree `fatia/ap-12-estados`: `node node_modules/vitest/vitest.mjs run src/app/lib/caseManagementContract.test.ts --maxWorkers=1` PASS (2 testes, exit 0); `npm.cmd run typecheck --prefix programa/frontend` PASS (exit 0); ESLint com `--config eslint.config.mjs` PASS nos arquivos da aplicação (exit 0; os dois arquivos em `packages/contracts` foram reportados como fora da raiz do ESLint); `git diff --check` será executado antes do commit. A tentativa de reinstalação completa com `npm.cmd install --ignore-scripts --offline` não foi usada como evidência: falhou por `ENOTCACHED` para o tarball de `lucide-react`; nenhum pacote novo foi obtido da rede.

AP-14 está IMPLEMENTED/LOCAL_VERIFIED, ainda não homologada. Qwen CLI `qwen3.8-flash` não produziu parecer dentro do timeout anterior, Antigravity não está disponível nesta sessão e Claude permanece como revisão independente de portão; nenhum desses estados é tratado como aprovação. Percentual oficial permanece indisponível até AP-10; não há numerador/denominador oficial válido e os dias restantes continuam não estimáveis. Risco principal: o contrato compartilhado ainda precisa de CI e dos revisores formais, além da validação E2E autenticada dos fluxos reais de caso e upload.

CI do SHA `d32a9ed` no PR #34: `Plano e GOAL` PASS e `API — lint, contratos e RLS PostgreSQL` PASS no run `52522393119`. Isso verifica os gates automatizados executados pelo workflow; não substitui revisão independente, E2E autenticado ou homologação do portão.

## Checkpoint AP-15 — 29/12/2026

A raiz de cada caso agora apresenta a prévia `EvidenceDebatePreview`, com abas `Provas` e `Debate`, dados sintéticos e o rótulo persistente `Demonstração simulada`. A prévia informa que não analisa autos, não valida fontes e não representa opinião jurídica; não chama IA, não escreve dados e não cria botões de ação fictícios. A alternância é acessível por teclado e cada estado usa conteúdo local explícito.

Evidências locais: `node node_modules/vitest/vitest.mjs run src/app/components/projects/EvidenceDebatePreview.test.tsx --maxWorkers=1` PASS (1 teste, exit 0); `npm.cmd run typecheck --prefix programa/frontend` PASS (exit 0); ESLint focal com `--config eslint.config.mjs` PASS (exit 0); `npm.cmd run build --prefix programa/frontend` PASS (48 rotas, exit 0). AP-15 está IMPLEMENTED/LOCAL_VERIFIED, não homologada. O aceite real de provas/debate permanece no G-APP-2, conforme o GOAL; revisão independente, axe e E2E autenticado ainda estão pendentes. Percentual oficial continua indisponível até AP-10; dias restantes não estimáveis. Risco principal: a prévia visual não comprova análise real, isolamento em dados vivos ou o rito de debate do motor.

CI do SHA `dd8ac07` no PR #34: `Plano e GOAL` PASS e `API — lint, contratos e RLS PostgreSQL` PASS no run `52523919871`. O CI verde cobre os gates automatizados, não a homologação independente da interface.

## Checkpoint AP-16 — 29/12/2026

Os contratos compartilhados de fluxo documental foram consolidados em `packages/contracts/src/document-workflow.ts`, incluindo estados de citação, fila/decisão humana, versão de rascunho, pedidos, exportação e bloqueadores de aprovação. A prévia `DraftWorkflowPreview` foi integrada à raiz do caso: mostra peça sintética, citações `NÃO CONFIRMADA`/`INDISPONÍVEL`, fatores da força do pedido sem percentual, nível oculto até RQ-72b e aprovação indisponível por falta de versão/citações/segundo fator/contrato homologado. Não existe ação que finja aprovar ou exportar.

Evidências locais: testes focais AP-14/AP-16 PASS (2 arquivos, 3 testes, exit 0); `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal PASS; `npm.cmd run build --prefix programa/frontend` PASS (48 rotas, exit 0). AP-16 está IMPLEMENTED/LOCAL_VERIFIED, ainda não homologada. A integração real de citações, editor, exportação e aprovação segue nos portões G-APP-2/G-APP-3; não há backend real conectado nesta fatia. Percentual oficial continua indisponível até AP-10; dias restantes não estimáveis. Risco principal: os contratos e a prévia ainda precisam de revisão independente e E2E autenticado, e a prova de invalidação por edição/MFA depende do motor real.

CI do SHA `7648de7` no PR #34: `Plano e GOAL` PASS e `API — lint, contratos e RLS PostgreSQL` PASS no run `52524993734`. O resultado confirma os gates automatizados; não substitui a homologação independente nem o E2E autenticado.

## Checkpoint AP-17 — 29/12/2026

Foi acrescentado à página inicial o painel `AccountSupportPreview`, com orientação de primeiro uso, perfil, pessoas e acesso, IA da pessoa, auditoria, avisos e ajuda. Os links apontam somente para rotas existentes; avisos, que ainda não têm fluxo liberado nesta etapa, aparecem como `Em planejamento`. O painel usa linguagem de estado, não revela casos restritos e não promete conexão externa de IA.

Evidências locais: `node node_modules/vitest/vitest.mjs run src/app/components/dz23/AccountSupportPreview.test.tsx --maxWorkers=1` PASS (1 teste, exit 0); `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal PASS; `npm.cmd run build --prefix programa/frontend` PASS (48 rotas, exit 0). AP-17 está IMPLEMENTED/LOCAL_VERIFIED, ainda não homologada. Auditoria real, avisos Windows, E2E autenticado, axe e revisão independente permanecem pendentes. Percentual oficial continua indisponível até AP-10; dias restantes não estimáveis. Risco principal: a página de orientação ainda não prova os fluxos de permissão, sessão expirada, auditoria e notificações em ambiente autenticado.

CI do SHA `0882c40` no PR #34: `Plano e GOAL` PASS e `API — lint, contratos e RLS PostgreSQL` PASS no run `52525756398`. O CI verde cobre os gates automatizados, não a homologação independente da experiência.

## Checkpoint AP-18 / G-APP-1 — 29/12/2026

Auditoria do portão: `ABERTO`. Os builds, typechecks, testes focais e CI das AP-14–17 não provam o G-APP-1 completo. Ainda faltam E2E autenticado na janela Electron e em Chromium, axe sem violação em todas as telas, comparação visual nas dimensões do plano, teste de teclado/zoom/janela estreita abrangente e revisão independente/aceite humano. O programa foi aberto localmente com `npm.cmd run start:local --prefix programa/desktop`; a janela Electron DZ23 está disponível para inspeção do dono. Nenhuma conclusão de homologação foi emitida.

Percentual oficial: indisponível até AP-10, sem numerador/denominador válido neste checkpoint. Dias restantes: não estimáveis. Bloqueio do portão: revisão independente e validações de homologação ainda não disponíveis/concluídas; isso não impede registrar o trabalho local já realizado, mas impede avançar o portão como PASS.

CI do SHA `c8440e8` no PR #34: `Plano e GOAL` PASS e `API — lint, contratos e RLS PostgreSQL` PASS no run `52526166830`. O CI valida os documentos e gates automatizados, mas o G-APP-1 permanece aberto por falta das provas de homologação.

## Checkpoint AP-19a — demonstração isolada

Branch `fatia/ap-19a-telas-demo`, derivada de `fddde0e` (AP-10). A prévia congelada `PREVIA_APP.html` tem SHA-256 `2C8885298CF3568FF512C33704A695012E425A5BA3CFFACC182A26EDFA7F86D3`; o adendo tem SHA-256 `FA1C77BAFF14FB975822119094B55D71FD769FB4D2C6A7872BDA10BADC5D4415`; `LISTA_DE_TELAS.csv` tem 210 endereços únicos. Foi criada uma demonstração Electron separada em `programa/demo`, com título/rodapé de dados inventados, cinco rotas de casca e teste de fronteira contra rede, IA, telemetria e persistência externa. O pacote real mantém allowlist em `programa/desktop/electron-builder.json` e teste negativo que rejeita variante demo dentro dele. Testes locais: demo 3/3 PASS; fronteira real 2/2 PASS; `node --check` dos dois JS PASS; `git diff --check` PASS. Lista marcada: 4/210 (`inicio`, `casos`, `novo`, `ativar`). A demonstração não fecha G-BASE/G-APP-1 nem promove requisito real; revisões Qwen, agente de interface, acessibilidade e Claude ainda não foram concluídas.

## Checkpoint AP-19b — caminho do caso demonstrativo

Branch `fatia/ap-19b-caso-demo`, sobre a AP-19a. A demonstração agora navega pelo caso sintético de Helena Duarte em Autos, Sofia do caso, Inventário, Provas, Ângulos, Debate, Pedidos, Peça, Aprovações e Peça pronta, com travas visíveis para revisão humana, citação pendente e exportação. E2E Electron percorre as 10 rotas e passa; teste de fronteira e `check:plano` passam. Lista marcada: 14/210. Ainda não é comparação visual homologada nem função real; CI e revisões independentes da nova fatia são pendentes.

## Checkpoint AP-19c — catálogo completo de endereços

Branch `fatia/ap-19c-catalogo-telas`, sobre `527b471`. `programa/demo/route-catalog.js` é gerado da `LISTA_DE_TELAS.csv`, valida 210 endereços únicos e é empacotado somente no instalador demo. O E2E Electron percorre os 210 endereços sem tela em branco, além de conferir 17 sessões e 50 áreas; isso prova cobertura de navegação, não conteúdo visual completo. A lista oficial permanece 14/210 até cada tela receber seu desenho e comparação de imagem. Testes de catálogo, fronteira e sintaxe passam; a fatia aguarda instalador, CI e revisões independentes.

## Checkpoint AP-19d — escritório, configurações e ajuda

Branch `fatia/ap-19d-escritorio-config`, sobre `da5a7dc`. Os endereços de Escritório e Configurações agora têm telas demonstrativas com estado explícito “Em planejamento”, sem clientes, valores, prazos ou integrações inventados. O instalador demo foi regenerado após a alteração. E2E dos 210 endereços, teste de fronteira e sintaxe passam. A lista permanece 14/210 porque ainda faltam comparação visual e revisão independente.

## Checkpoint AP-19e — Nuvem, Celular, Empresarial e Treinamento

Branch `fatia/ap-19e-nuvem-celular`, sobre `fdc0ed9`. As rotas de Nuvem, Celular, Empresarial e Treinamento agora usam telas de demonstração com estado explícito de disponibilidade, sem simular conexão, cliente, dados empresariais ou treinamento real. E2E dos 210 endereços, teste de fronteira e sintaxe passam. Alterações concorrentes encontradas em documentos da prévia foram preservadas e não fazem parte desta fatia.

## Checkpoint AP-19a — prévia oficial no instalador — 30/12/2026

O adendo v2 foi aplicado ao instalador de demonstração: `programa/demo/main.js` agora abre diretamente `PREVIA_APP.html`, copiado sem alteração de `docs/plano/telas/PREVIA_APP.html`. A soma SHA-256 da cópia e da origem é `EA9CABA150D07A537F148288F82894746BEFC00DFF73D1832792E3BC557CF921`. O pacote deixou de empacotar o renderer resumido como entrada e passou a incluir o HTML oficial inteiro. A busca da própria prévia encontrou 217 endereços, e o pacote extraído do Electron foi aberto e conferido com título, logo e 217 telas.

Evidências locais no SHA `3f691be`: `npm.cmd test --prefix programa/demo` PASS (4 testes); `npm.cmd run e2e --prefix programa/demo` PASS (prévia oficial, 217 telas, busca, navegação, tema e ausência de rede); `npm.cmd run test:package-boundary --prefix programa/desktop` PASS (2 testes); `npm.cmd run check:plano` PASS; `npm.cmd run check:matrizes` PASS; instalador `programa/demo/dist/DZ23-Juridico-IA-DEMONSTRACAO-0.1.0-x64.exe` gerado; execução direta do `app.asar` PASS. A demonstração é uma visualização sintética e não fecha requisitos reais nem portões do GOAL.

Em seguida, o componente compartilhado `programa/frontend/src/app/components/site-logo.tsx` passou a usar `programa/frontend/public/dz23-logo.png` com `next/image`, removendo o `MikeIcon` da marca visível. SHA `e5db0b7`: typecheck do frontend PASS, lint focal PASS e build do frontend PASS (48 rotas). O lint completo permanece FAIL por 99 erros preexistentes fora desta alteração; não foram misturados ao lote. Revisão independente e homologação visual do programa real continuam pendentes.

Percentual oficial: indisponível até AP-10, conforme o GOAL; a demonstração tem 217/217 endereços navegáveis, mas isso não conta como funções prontas. Estimativa: a referência vigente do GOAL para a Etapa 0 continua 10 dias úteis [H]; dias restantes do programa não são estimáveis com rigor enquanto os portões anteriores e as revisões independentes estiverem abertos. Riscos: CI de Serviços nativos Windows do SHA `3f691be` ainda estava em execução no fechamento deste checkpoint; os documentos `MAPA_DO_PRODUTO.md`, `ADENDO_TELAS_DO_APP.md`, `LISTA_DE_TELAS.csv` e `PREVIA_APP.html` têm alterações concorrentes e foram preservados sem entrar nos commits.

## Checkpoint AP-19b — casca oficial no programa real — 30/12/2026

O programa real em `programa/frontend` agora abre pela rota `/dz23-program` com a casca DZ23, sem pedir endereço de servidor: menu em português, modo local indicado, cabeçalho, busca com `Ctrl K` indicado, ajuda por tela, alternância de tema, Sofia, Casos, Novo caso, Configurações e Conectar minha IA. Os estados vazios e as conexões ainda não liberadas são explícitos; não foram incluídos dados inventados da demonstração nem chaves, senhas ou conexões externas. A marca visível antiga foi substituída pela marca DZ23 nos componentes compartilhados.

Evidências locais no SHA `dc555e6`: `npm.cmd run typecheck --prefix programa/frontend` PASS; `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); ESLint focal nos arquivos novos e na entrada PASS; `git diff --check` PASS. CI do GitHub `Backend gates` e `Plano e GOAL` PASS no run `52544483809`. O instalador real AP-19b não foi gerado: `programa/desktop/local-stack` não existe neste worktree, portanto não há pilha local empacotável; não foi usado o instalador de shell como substituto.

AP-19b está IMPLEMENTED/LOCAL_VERIFIED, não homologada. A casca está pronta de forma verificável; as 217 telas completas e os fluxos reais continuam pendentes das AP-19c–f. Percentual oficial: indisponível até AP-10, sem numerador/denominador válido neste checkpoint; telas prontas de 217: `0/217` no programa real (a prévia demo `217/217` não conta). Estimativa: referência da Etapa 0 de 10 dias úteis [H], dias restantes não estimáveis com rigor enquanto os portões e revisões independentes permanecem abertos. Riscos: comparação visual 1440×900/1024×768, axe, zoom 200%, E2E Electron autenticado e revisão independente ainda não foram executados; a pilha local precisa ser disponibilizada para o instalador real.

## Checkpoint AP-19c — fluxo de caso no programa real — 30/12/2026

O shell real agora permite criar um caso local sem dados inventados e abrir um fluxo único com as etapas `Documentos`, `Inventário`, `Provas`, `Debate`, `Pedidos`, `Peça`, `Aprovações` e `Peça pronta`. As etapas são navegáveis, indicam o que depende do motor e mantêm bloqueadas a aprovação e a peça pronta enquanto não existem autos, citações confirmadas e revisão humana. O texto deixa claro que a Sala de Debate não gera argumento sem fonte e que o programa não promete resultado.

Evidências locais no SHA `4c45f1d`: `node node_modules/vitest/vitest.mjs run src/app/components/dz23/DZ23ProgramShell.test.tsx --maxWorkers=1` PASS (2 testes); `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal PASS; `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI `Backend gates` e `Plano e GOAL` PASS no run `52546057498`.

AP-19c está IMPLEMENTED/LOCAL_VERIFIED somente para a casca e os estados do fluxo, não para análise de autos, OCR, citações, IA ou exportação. O instalador real continua BLOQUEADO_POR_AMBIENTE porque `programa/desktop/local-stack` não existe neste worktree. Telas prontas reais: `0/217`; a prévia de demonstração `217/217` permanece separada e não conta. Percentual oficial: indisponível até AP-10. Indicador operacional não oficial: AP-19a fechada e AP-19b/AP-19c com implementação local parcial, sem homologação visual. Estimativa: dias restantes não estimáveis com rigor; a referência da Etapa 0 continua 10 dias úteis [H]. Próximo passo: anexação e leitura de documentos no fluxo real, seguida de inventário e evidências, após disponibilizar a pilha local para empacotamento.

## Checkpoint AP-19c — criação e upload conectados — 30/12/2026

O fluxo do programa real deixou de ser apenas uma casca local: o formulário de novo caso valida cliente, parte contrária e área e chama o contrato existente `createProject`; a etapa `Documentos` chama `uploadProjectDocuments` para enviar arquivos ao caso criado, aceita formatos documentais explícitos e mostra estados de envio, sucesso e erro. Nenhum caso, documento, argumento, citação ou aprovação fictícia foi criado. As etapas posteriores continuam bloqueadas até existirem inventário, fontes confirmadas e revisão humana.

Evidências locais no SHA `286f070`: teste focal `DZ23ProgramShell.test.tsx` PASS (2 testes, exit 0); `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal dos arquivos alterados PASS; `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI `Backend gates` e `Plano e GOAL` PASS no run `52547214350`. O commit foi enviado para `fatia/ap-19e-nuvem-celular` sem incluir as alterações concorrentes de `MAPA_DO_PRODUTO.md`, `ADENDO_TELAS_DO_APP.md`, `LISTA_DE_TELAS.csv`, `PREVIA_APP.html`, `.qwen` ou `.runtime-dz23`.

AP-19c está IMPLEMENTED/LOCAL_VERIFIED para criação e upload, não homologada e não concluída como produto jurídico. O instalador real continua `BLOQUEADO_POR_AMBIENTE` porque `programa/desktop/local-stack` não existe neste worktree. Telas prontas reais: `0/217`; a demonstração oficial continua `217/217` endereços navegáveis, mas não conta. Percentual oficial: indisponível até AP-10, sem numerador/denominador válido neste checkpoint. Estimativa: dias restantes não estimáveis com rigor; a referência da Etapa 0 continua 10 dias úteis [H]. Risco principal: falta conectar inventário/extração/validação de fontes ao caso persistido, além de E2E autenticado, comparação visual, acessibilidade e revisão independente.
## Checkpoint AP-19c — reabertura de casos persistidos — 30/12/2026

A tela `Casos` agora carrega a lista pelo contrato existente `listProjects`, exibe carregando/erro/vazio e reabre um caso persistido pelo seu `id`; a criação de caso atualiza a lista local após o retorno do servidor. Nenhum endpoint novo, dado fictício ou permissão no cliente foi criado.

Evidências locais no SHA `b2ef129`: `DZ23ProgramShell.test.tsx` PASS (3 testes, exit 0), incluindo reabertura de caso persistido; `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal PASS; `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI `Backend gates` e `Plano e GOAL` PASS no run `52548463229`.

AP-19c permanece IMPLEMENTED/LOCAL_VERIFIED, não homologada. Telas prontas reais continuam `0/217`; a prévia demo `217/217` não conta. Percentual oficial: indisponível até AP-10; não há denominador oficial válido nesta fase. Estimativa [H]: Etapa 0 continua referenciada em 10 dias úteis, sem dias restantes confiáveis enquanto G-BASE, revisões independentes e homologação permanecem abertos. Risco principal: o fluxo ainda não apresenta inventário real nem processamento documental; o instalador real segue `BLOQUEADO_POR_AMBIENTE` pela ausência de `programa/desktop/local-stack`.

## Checkpoint AP-19c — documentos persistidos no caso — 30/12/2026

A etapa `Documentos` agora consulta `getProjectDirectoryLevel` para mostrar os documentos autorizados do caso, seus estados de processamento e estados de carregamento/erro/vazio; após upload, a listagem é atualizada pelo mesmo contrato. A atualização manual não cria dados e não permite acesso fora do caso retornado pelo servidor.

Evidências locais no SHA `c2b29ee`: `DZ23ProgramShell.test.tsx` PASS (3 testes, exit 0); `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal PASS; `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI `Backend gates` e `Plano e GOAL` PASS no run `52549844309`.

AP-19c permanece IMPLEMENTED/LOCAL_VERIFIED, não homologada. Telas prontas reais continuam `0/217`; a prévia demo `217/217` não conta. Percentual oficial: indisponível até AP-10. Estimativa [H]: Etapa 0 referenciada em 10 dias úteis; dias restantes não estimáveis com rigor enquanto G-BASE, revisões independentes e homologação permanecem abertos. Risco principal: a fila de processamento e o inventário real ainda não estão representados por contrato específico nesta casca; o instalador real segue `BLOQUEADO_POR_AMBIENTE` pela ausência de `programa/desktop/local-stack`.

## Checkpoint AP-19c — evidência de documentos persistidos — 30/12/2026

Foi acrescentado teste de contrato de interface para um diretório autorizado com documento persistido: a tela exibe o nome do arquivo e o estado `Pronto para leitura`, sem fabricar conteúdo ou afirmar que o OCR já ocorreu.

Evidências locais no SHA `9834d74`: `DZ23ProgramShell.test.tsx` PASS (4 testes, exit 0); ESLint focal PASS; `npm.cmd run typecheck --prefix programa/frontend` PASS; o build do componente permanece PASS no SHA anterior de código `c2b29ee` e este commit altera somente teste. CI `Backend gates` e `Plano e GOAL` PASS no run `52550542321`.

AP-19c continua IMPLEMENTED/LOCAL_VERIFIED, não homologada. Telas reais: `0/217`; a prévia demo não conta. Percentual oficial indisponível até AP-10. Estimativa [H]: referência da Etapa 0 em 10 dias úteis; dias restantes não estimáveis com rigor. O inventário jurídico permanece pendente porque nenhum contrato de inventário foi encontrado nesta cópia; o instalador real continua bloqueado pela ausência de `programa/desktop/local-stack`.
## Checkpoint AP-19c — metadados do inventário documental — 30/12/2026

O programa agora exibe, quando fornecidos pelo diretório autorizado, o número de páginas, páginas sem camada de texto, tipo de arquivo e estado de processamento de cada documento. Esses dados são metadados persistidos do servidor; a interface não os transforma em inventário jurídico, não afirma OCR concluído e não cria conteúdo.

Evidências locais no SHA `64f1060`: `DZ23ProgramShell.test.tsx` PASS (4 testes, exit 0), incluindo `12 página(s) · 2 sem texto · PDF`; ESLint focal PASS; `npm.cmd run typecheck --prefix programa/frontend` PASS; `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI `Backend gates` e `Plano e GOAL` PASS no run `52551648792`.

AP-19c permanece IMPLEMENTED/LOCAL_VERIFIED, não homologada. Telas reais: `0/217`; a prévia demo `217/217` não conta. Percentual oficial indisponível até AP-10. Estimativa [H]: Etapa 0 referenciada em 10 dias úteis, sem dias restantes confiáveis. Inventário jurídico por página, OCR e extração continuam pendentes de contrato/fluxo próprio; o instalador real segue `BLOQUEADO_POR_AMBIENTE` pela ausência de `programa/desktop/local-stack`.

## Checkpoint AP-14/AP-19c — tela de inventário na casca real — 30/12/2026

A etapa `Inventário` deixou de ser apenas um estado de planejamento: o programa real apresenta o resumo dos documentos autorizados, arquivos localizados, páginas calculadas, páginas sem texto, situação e origem. A tela mantém o aviso de limite: não afirma inventário jurídico completo, OCR concluído, classificação de peças ou links para folhas enquanto o motor correspondente não estiver ligado ao programa.

Evidências locais no SHA `4128b68`: `DZ23ProgramShell.test.tsx` PASS (4 testes, incluindo a tela de Inventário); ESLint focal PASS; `npm.cmd run typecheck --prefix programa/frontend` PASS; `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI `Backend gates` e `Plano e GOAL` PASS no run `52553674417`.

Estado da casca: IMPLEMENTED/LOCAL_VERIFIED, não homologada. Equivalência com `PREVIA_APP.html`: ainda não 100%; telas funcionais reais `0/217` para fins do aceite, pois a prévia demo não promove requisito real. Percentual oficial indisponível até AP-10. Só será comunicado “casca 100%” após comparação das telas/estados reais com a prévia oficial, incluindo responsividade, teclado, zoom, erro, vazio, sem permissão e sem conexão. O instalador real continua `BLOQUEADO_POR_AMBIENTE` pela ausência de `programa/desktop/local-stack`.

## Checkpoint AP-14/AP-19c — superfícies de Provas e Debate — 30/12/2026

As etapas `Provas` e `Debate` agora têm superfícies reais navegáveis na casca do programa, com seus blocos de trabalho e estados explícitos `Aguardando motor jurídico`. A interface não fabrica provas, argumentos, fontes ou avaliações: informa que os dados dependem de autos validados, fontes e conexão autorizada. O fallback legado foi ajustado para remover comparações mortas depois da separação dessas telas.

Evidências locais no SHA `9e100bd`: `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal em `DZ23ProgramShell.tsx` e `DZ23ProgramShell.test.tsx` PASS; `node node_modules/vitest/vitest.mjs run src/app/components/dz23/DZ23ProgramShell.test.tsx --maxWorkers=1` PASS (4 testes); `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI do GitHub `Backend gates` e `Plano e GOAL` PASS no run `52555133915`.

Estado: IMPLEMENTED/LOCAL_VERIFIED para as superfícies e estados da casca, não homologado e não funcional como motor jurídico. Telas funcionais reais: `0/217`; a prévia demo `217/217` não conta. Percentual oficial: indisponível até AP-10. A casca ainda não é 100% fiel à `PREVIA_APP.html`; a comunicação de 100% só ocorrerá após comparação visual e funcional das telas reais, responsividade, teclado, zoom, erro, vazio, sem permissão e sem conexão. Estimativa [H]: referência da Etapa 0 em 10 dias úteis; dias restantes não são confiáveis enquanto os portões, revisão independente e instalador real permanecem abertos. Risco principal: provas e debate ainda dependem da ligação homologada ao motor jurídico, e `programa/desktop/local-stack` continua ausente para o instalador real.

## Checkpoint AP-14/AP-19c — fluxo visual das etapas finais do caso — 30/12/2026

As etapas `Pedidos`, `Peça`, `Aprovações` e `Peça pronta` agora têm superfícies próprias na casca real, com blocos de trabalho, navegação compartilhada e estados de indisponibilidade visíveis. Aprovação e documento final permanecem bloqueados; a interface não cria pedidos, peças, citações, resultados ou auditorias fictícias. O conteúdo informa claramente a dependência de autos, fontes conferidas, revisão humana e motor jurídico.

Evidências locais no SHA `4b2b56e`: `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal em `DZ23ProgramShell.tsx` e `DZ23ProgramShell.test.tsx` PASS; `node node_modules/vitest/vitest.mjs run src/app/components/dz23/DZ23ProgramShell.test.tsx --maxWorkers=1` PASS (4 testes); `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI do GitHub `Backend gates` e `Plano e GOAL` PASS no run `52555483410`.

Estado: IMPLEMENTED/LOCAL_VERIFIED para a casca e os estados de bloqueio, não homologado e não funcional como motor jurídico. Telas funcionais reais: `0/217`; a prévia demo `217/217` não conta. Percentual oficial: indisponível até AP-10. A casca continua abaixo de 100% de fidelidade à `PREVIA_APP.html`; só emitirei o aviso de 100% após comparação visual e funcional das telas reais, responsividade, teclado, zoom, erro, vazio, sem permissão e sem conexão. Estimativa [H]: referência da Etapa 0 em 10 dias úteis; dias restantes não são confiáveis enquanto portões, revisões independentes e instalador real permanecem abertos. Risco principal: o motor jurídico, validação de fontes, exportação e `programa/desktop/local-stack` ainda não estão ligados/disponíveis para o programa real.

## Checkpoint AP-19c — navegação dos grupos principais — 30/12/2026

O shell real agora expõe os grupos principais presentes na prévia oficial: Sofia, Conversa, Casos, Novo caso, Biblioteca, Tabela, Estúdio, Roteiros, Aprovações, Peça pronta, Escritório, Conectar minha IA e Configurações. As novas superfícies têm títulos, blocos de trabalho, estados vazios/planejados e aviso explícito de que não estão operacionais antes de contrato, permissões e homologação. A busca do shell também passa a encontrar esses destinos.

Evidências locais no SHA `0e6807c`: `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal em `DZ23ProgramShell.tsx` e `DZ23ProgramShell.test.tsx` PASS; `node node_modules/vitest/vitest.mjs run src/app/components/dz23/DZ23ProgramShell.test.tsx --maxWorkers=1` PASS (5 testes); `npm.cmd run build --prefix programa/frontend` PASS (49 rotas). CI do GitHub `Backend gates` e `Plano e GOAL` PASS no run `52557700527`.

Estado: IMPLEMENTED/LOCAL_VERIFIED para a navegação e superfícies da casca, não homologado. Essa ampliação não converteu as 217 telas em implementações completas: telas funcionais reais permanecem `0/217`, e a prévia demo `217/217` não conta. Percentual oficial indisponível até AP-10. A casca ainda não é 100% fiel à `PREVIA_APP.html`; o aviso de 100% depende da comparação tela a tela, estados, responsividade, teclado, zoom, acessibilidade e revisão independente. Estimativa [H]: referência da Etapa 0 em 10 dias úteis; dias restantes não são confiáveis enquanto os portões e a homologação permanecerem abertos. Risco principal: os grupos novos ainda são superfícies de casca e dependem de contratos e motor jurídico reais.

## Checkpoint AP-19c — navegação completa do fluxo de caso — 30/12/2026

O fluxo do caso passou a expor as etapas adicionais da prévia oficial: `Sofia do caso`, `Ângulos`, `Quadro`, `Tabela do caso`, `Tribunal` e `Memória`, além de Documentos, Inventário, Provas, Debate, Pedidos, Peça, Aprovações e Peça pronta. Cada etapa tem superfície própria, título, blocos de trabalho e estado explícito; Tribunal, memória, IA e análise não fingem consultas, fatos ou conclusões que ainda dependem do motor e de contratos homologados.

Evidências locais no SHA `8566bc6`: `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal em `DZ23ProgramShell.tsx` e `DZ23ProgramShell.test.tsx` PASS; `node node_modules/vitest/vitest.mjs run src/app/components/dz23/DZ23ProgramShell.test.tsx --maxWorkers=1` PASS (5 testes); `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI do GitHub `Backend gates` e `Plano e GOAL` PASS no run `52558366483`.

Estado: IMPLEMENTED/LOCAL_VERIFIED para a navegação e casca estrutural do fluxo, não homologado. Telas funcionais reais continuam `0/217`; a prévia demo `217/217` não conta. Percentual oficial indisponível até AP-10. A casca ainda não é 100% fiel à `PREVIA_APP.html`; a confirmação depende de comparação visual tela a tela, comportamento responsivo, teclado, zoom, acessibilidade e revisão independente. Estimativa [H]: referência da Etapa 0 em 10 dias úteis; dias restantes não confiáveis enquanto o motor jurídico, instalador real, portões e homologação permanecerem abertos. Risco principal: as novas superfícies ainda não possuem processamento jurídico real nem contratos de consulta, memória, tribunal ou exportação.

## Checkpoint AP-19c — subáreas de Configurações — 30/12/2026

Configurações deixou de ser uma única lista: o shell agora expõe as 11 subáreas da prévia — Inteligência artificial, Modelos, Integrações, Pessoas, Dispositivos conectados, Perfil, Cópia de segurança, Auditoria, Atualização, Dados e privacidade e Sobre o DZ23. A navegação interna possui layout de duas colunas no desktop e uma coluna em telas estreitas. Somente a abertura das conexões de IA tem ação de navegação; as demais áreas permanecem claramente marcadas como planejamento e não aplicam alterações sensíveis.

Evidências locais no SHA `e4e6f04`: `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal em `DZ23ProgramShell.tsx` e `DZ23ProgramShell.test.tsx` PASS; `node node_modules/vitest/vitest.mjs run src/app/components/dz23/DZ23ProgramShell.test.tsx --maxWorkers=1` PASS (6 testes); `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI do GitHub `Backend gates` e `Plano e GOAL` PASS no run `52559290003`.

Estado: IMPLEMENTED/LOCAL_VERIFIED para a navegação da casca, não homologado. As subáreas ainda não constituem integrações operacionais nem alteram dados. Telas funcionais reais permanecem `0/217`; a prévia demo `217/217` não conta. Percentual oficial indisponível até AP-10. A casca ainda não é 100% fiel à `PREVIA_APP.html`; a confirmação depende de comparação visual tela a tela, estados, responsividade, teclado, zoom, acessibilidade e revisão independente. Estimativa [H]: referência da Etapa 0 em 10 dias úteis; dias restantes não confiáveis enquanto contratos, motor jurídico, instalador real e homologação permanecerem abertos. Risco principal: falta validar a equivalência visual com a prévia no runtime e ligar os contratos reais de segurança, dados e integrações.

## Checkpoint AP-19c — submódulos de Escritório — 30/12/2026

O grupo Escritório agora possui navegação interna para os 11 módulos da prévia: Prazos, Agenda, Publicações, Clientes, Consulta, Precedentes, Cálculos, Recursos, Audiência, Financeiro e Gestão. Cada módulo possui título, blocos próprios e estado explícito `Em planejamento`; nenhum prazo, cliente, publicação, cálculo, consulta processual ou valor financeiro é inventado. A troca de módulo é validada por teste de interface.

Evidências locais no SHA `890daa5`: `npm.cmd run typecheck --prefix programa/frontend` PASS; ESLint focal em `DZ23ProgramShell.tsx` e `DZ23ProgramShell.test.tsx` PASS; `node node_modules/vitest/vitest.mjs run src/app/components/dz23/DZ23ProgramShell.test.tsx --maxWorkers=1` PASS (6 testes); `npm.cmd run build --prefix programa/frontend` PASS (49 rotas); `git diff --check` PASS. CI do GitHub `Backend gates` e `Plano e GOAL` PASS no run `52560024336`.

Estado: IMPLEMENTED/LOCAL_VERIFIED para a navegação estrutural de Escritório, não homologado e sem contratos operacionais. Telas funcionais reais permanecem `0/217`; a prévia demo `217/217` não conta. Percentual oficial indisponível até AP-10. A casca ainda não é 100% fiel à `PREVIA_APP.html`; a confirmação depende de comparação visual tela a tela, estados, responsividade, teclado, zoom, acessibilidade e revisão independente. Estimativa [H]: referência da Etapa 0 em 10 dias úteis; dias restantes não confiáveis enquanto o motor jurídico, contratos, instalador real e homologação permanecerem abertos. Risco principal: os submódulos ainda são casca e não substituem a implementação real de prazos, agenda, publicações, clientes, consulta, cálculos, recursos, audiência ou financeiro.

## Checkpoint AP-19e — verificação da casca Electron e auditoria visual inicial — 29/12/2026

Foi verificada a casca do programa Electron sem alterar os quatro documentos concorrentes (`MAPA_DO_PRODUTO.md`, `ADENDO_TELAS_DO_APP.md`, `LISTA_DE_TELAS.csv` e `PREVIA_APP.html`). A identidade foi conferida por SHA-256: `marca/escudo-512.png` = `programa/frontend/public/dz23-escudo.png` = `programa/desktop/src/assets/dz23-escudo.png`; `marca/logo-fundo-claro.png` = `programa/frontend/public/dz23-logo.png`. O local para substituir a logo do frontend é `programa/frontend/public/`, preservando os nomes `dz23-logo.png` e `dz23-escudo.png`.

Evidências locais: `npm.cmd test` em `programa/desktop` PASS (95 testes, 5 ignorados por dependências nativas ausentes); `npm.cmd run test:package-boundary` PASS (2/2); `npm.cmd run audit:terms` PASS; `npm.cmd run e2e:shell` PASS (tela de conexão, recusa de endereço do Mike, servidor auto-hospedado de teste, reabertura e isolamento da ponte). O CI do último checkpoint `6b01f889f2e0c3d41e5596c080eee7206779aa8d` está verde no run `52560310770`.

A auditoria visual do frontend real foi iniciada em `http://127.0.0.1:3110/dz23-program`, mas não homologada: `/api/auth/session` respondeu HTTP 503 porque `API_BASE_URL` não está configurada e não há serviço ouvindo em `127.0.0.1:3001`. Não foi criado backend falso, bypass de autenticação ou mock fora de teste. O frontend exibiu corretamente o estado de indisponibilidade de sessão, porém a tela autenticada não pôde ser comparada à prévia.

Estado: IMPLEMENTED/LOCAL_VERIFIED para a casca Electron, não HOMOLOGATED. Telas funcionais reais permanecem `0/217`; a prévia demo `217/217` não conta. Percentual oficial indisponível até AP-10. A casca não é 100% fiel à `PREVIA_APP.html` enquanto a comparação runtime tela a tela, responsividade, teclado, zoom, acessibilidade e revisão independente não forem concluídas. Estimativa [H]: a referência da Etapa 0 continua em 10 dias úteis; dias restantes não são confiáveis enquanto G-BASE, backend local, instalador real e homologação permanecem abertos. Risco principal: a indisponibilidade do backend impede a validação visual autenticada e os fluxos reais; `programa/desktop/local-stack` continua ausente para o instalador local.

## Checkpoint AP-19e — auditoria de sincronização das logos — 29/12/2026

A auditoria de marca passou a comparar SHA-256 entre a fonte em `marca/`, a cópia pública do frontend e o asset do desktop. Divergência, arquivo ausente ou cópia incompleta agora falha o auditor do pacote. Nenhum segredo, documento concorrente ou dado pessoal foi incluído.

Evidências locais no SHA `552dec1`: `node --check scripts/dz23/brand-audit.mjs` PASS; `node scripts/dz23/brand-audit.mjs --dist=dist` PASS; suíte Electron `95 PASS / 5 skips previstos`; `test:package-boundary` 2/2 PASS; `audit:terms` PASS; `e2e:shell` PASS. CI verde: [Windows desktop DZ23 run 52562359751](https://github.com/LMPrado-DZ23/juridico-ai/actions/runs/52562359751), [Backend gates run 52562359838](https://github.com/LMPrado-DZ23/juridico-ai/actions/runs/52562359838) e [Serviços nativos Windows run 52562359763](https://github.com/LMPrado-DZ23/juridico-ai/actions/runs/52562359763).

Estado: IMPLEMENTED/LOCAL_VERIFIED para a proteção de identidade, não HOMOLOGATED para o programa inteiro. Telas funcionais reais permanecem `0/217`; a prévia demo `217/217` não conta. Percentual oficial indisponível até AP-10. A casca não é 100% fiel à `PREVIA_APP.html` enquanto a comparação runtime tela a tela, responsividade, teclado, zoom, acessibilidade e revisão independente não forem concluídas. Estimativa [H]: a referência da Etapa 0 continua em 10 dias úteis; dias restantes não são confiáveis enquanto G-BASE, backend local, instalador real e homologação permanecem abertos. Risco principal: o frontend autenticado ainda não pôde ser comparado em runtime porque `API_BASE_URL`/backend local não está disponível neste worktree.

## Checkpoint AP-19e — empacotamento Windows autocontido — 30/12/2026

Foi adicionada a trilha de empacotamento do programa Windows com a pilha local real: preparação nativa Windows fixada permanece separada da construção da aplicação; os serviços PostgreSQL, PostgREST e GoTrue são copiados somente depois dos manifestos verificados; o frontend Next standalone e o backend compilado são staged em `local-stack/app`; e o Electron Builder possui configuração NSIS de instalador autocontido (`dist:local:win`). O workflow Windows agora prepara os binários fixados, compila GoTrue, monta a pilha, constrói o instalador e publica o artefato de CI.

Evidências locais no SHA `e0d81c2`: `node --check` dos três scripts JavaScript novos PASS; parser PowerShell do script Windows PASS; `npm.cmd test --prefix programa/desktop` PASS (`95 passed`, `0 failed`, `5 skipped` por dependências nativas POSIX ausentes); `npm.cmd run test:package-boundary --prefix programa/desktop` PASS (`2/2`); `npm.cmd run audit:terms --prefix programa/desktop` PASS; auditoria da marca PASS; `npm.cmd run local:build:cross --prefix programa/desktop` PASS — backend compilado, catálogo offline com 169 skills e frontend Next com 49 rotas. O frontend emitiu apenas warnings upstream dos pacotes DOCX/PPTX sobre top-level await; não houve erro de build.

O commit foi enviado para o novo repositório do proprietário: `https://github.com/dz23juridico/app/tree/fatia/ap-19e-nuvem-celular`. O remoto anterior foi preservado localmente como `legacy-upstream`. A verificação de histórico antes do push encontrou `overlap_count=0` com `seguranca/auditoria-13`. Não foram enviados os quatro documentos concorrentes, `.qwen/`, `.runtime-dz23/` ou a alteração concorrente em `programa/frontend/AGENTS.md`.

Estado: IMPLEMENTED/LOCAL_VERIFIED para a trilha de empacotamento e build da aplicação; o instalador Windows autocontido ainda aguarda execução do preparo dos artefatos nativos fixados no CI Windows e smoke/E2E do instalador. Telas funcionais reais permanecem `0/217`; a prévia demo `217/217` não conta. Percentual oficial indisponível até AP-10. A casca não é 100% fiel à `PREVIA_APP.html` e o programa não está HOMOLOGATED. Estimativa [H]: a referência da Etapa 0 continua em 10 dias úteis; dias restantes não são confiáveis enquanto G-BASE, CI do instalador, motor jurídico e homologação permanecerem abertos. Risco principal: o build local não valida sozinho binários Windows preparados, inicialização dos cinco serviços, primeira execução, upgrade, recuperação e E2E autenticado do instalador.

## Checkpoint AP-19e — preparação do acervo local de legislação — 30/12/2026

O programa passa a preparar o acervo público `dz23juridico/leis-do-brasil` como
snapshot local versionado em `<userData>/knowledge/leis-do-brasil/`. O processo
principal baixa apenas o tarball HTTPS de `codeload.github.com`, fixa o commit
`3d3b51d7f45f8b6f8e0b4891da1c811fead495a5` e confere o SHA-256
`e8a475f48b7a8d1e1396e42c93a853c4ab089ec800c5eb010828f0fb02e6519e`. A
extração rejeita travessia, separadores Windows, links e tipos TAR não regulares;
falha de rede não bloqueia a abertura do programa. O caminho é passado ao
backend local por `DZ23_LEGAL_KNOWLEDGE_DIR`.

Evidências locais: `node --check` nos módulos alterados PASS; teste do acervo
`3/3` PASS; integração real contra o GitHub PASS (`state=ready`, SHA conferido,
3 entradas TAR, 1 arquivo extraído, licença MIT); suíte Electron `98 PASS / 5
skips previstos / 0 FAIL`. O repositório, no commit fixado, contém somente o
`LICENSE`; o manifesto registra `contentStatus: "license-only"`. Portanto, a
base de consulta jurídica ainda não está disponível: falta o corpus de leis ser
publicado e falta o indexador/serviço de busca homologado.

Estado: IMPLEMENTED/LOCAL_VERIFIED para download seguro, armazenamento e
detecção honesta do conteúdo; NÃO HOMOLOGATED como base jurídica. O app não
afirma vigência, completude ou validade normativa do conteúdo. Telas funcionais
reais permanecem `0/217`; percentual oficial indisponível até AP-10. Estimativa
[H]: a referência da Etapa 0 continua em 10 dias úteis; dias restantes não são
confiáveis enquanto o corpus, indexação, motor jurídico, CI do instalador e
homologação permanecerem abertos. Risco principal: atualizar o commit/SHA quando
o corpus for publicado e testar novamente com arquivos jurídicos reais, incluindo
licença, origem, vigência, busca e citações.
## Checkpoint AP-19e — CI verde do instalador Windows e acervo local — 30/12/2026

O CI confirmou a cadeia Windows autocontida no commit `9b89ac7` da branch
`fatia/ap-19e-nuvem-celular`. O workflow de serviços nativos concluiu com sucesso,
incluindo a prova de PostgreSQL, GoTrue e PostgREST com dados sintéticos. O
workflow desktop também concluiu com sucesso: testes desktop, preparação dos
serviços, build/stage da aplicação, criação do instalador NSIS, auditoria da
marca, auditoria de termos e upload do artefato.

Evidências CI: [serviços Windows run 52569930075](https://github.com/dz23juridico/app/actions/runs/52569930075)
e [Windows desktop run 52569930100](https://github.com/dz23juridico/app/actions/runs/52569930100),
ambos `success`. O artefato `dz23-juridico-windows-local-installer` foi publicado
com `497932557` bytes e baixado localmente para validação em
`%TEMP%/dz23-installer-check-52569930100-9fd9824872714c7c8f158c7f163fb184/`;
o executável é `DZ23 Jurídico.IA Setup 0.1.0.exe` com `500039160` bytes.

Estado: IMPLEMENTED/LOCAL_VERIFIED para o empacotamento Windows e a preparação
segura do snapshot de legislação; CI verde. O instalador ainda não é
HOMOLOGATED em uma máquina do proprietário, não há assinatura digital de
produção e o repositório `leis-do-brasil` no commit fixado continua
`contentStatus: "license-only"`, sem corpus nem indexador de consulta. Telas
funcionais reais permanecem `0/217`; a prévia demo `217/217` não conta.
Percentual oficial indisponível até AP-10. Estimativa [H]: não é possível
calcular dias restantes de forma confiável enquanto a homologação local, o
corpus jurídico, o indexador e o motor jurídico permanecerem abertos. Risco
principal: o instalador precisa ser aberto e exercitado em Windows pelo
proprietário antes de qualquer afirmação de release.
## Checkpoint AP-20 — baseline inicial da LOC-0 — 30/12/2026

Foi criado o coletor `programa/desktop/scripts/dz23/loc0-probe.mjs`, com o
módulo testável `src/local/capacity.js`. Ele registra plataforma, versão do
sistema, arquitetura, CPUs, memória, tamanho da aplicação, presença dos
componentes locais e espaço do volume do diretório de dados. A saída pode ser
salva atomicamente em JSON. Diretório de dados inexistente não causa falha nem
é criado artificialmente: o probe mede o volume ancestral e informa
`dataDirExists: false`.

Evidências no worktree: `node --check` dos dois módulos PASS; suíte desktop
`npm.cmd test --prefix programa/desktop` PASS (`100 passed`, `0 failed`, `5
skips previstos`); `npm.cmd run audit:terms --prefix programa/desktop` PASS;
`git diff --check` PASS; `npm.cmd run loc0:probe --prefix programa/desktop`
PASS no Windows atual, registrando `win32`, `x64`, 6 CPUs, 68.549.345.280 bytes
de memória total, 191.375.953.920 bytes disponíveis em disco e
`limitStatus: "NOT_DEFINED"`.

O ADR [ADR-023](../adr/ADR-023-loc0-capacidade-e-maquina.md) deixa explícito
que isso é somente baseline bruto. A prova exigida pela LOC-0 — 1.000, 5.000 e
20.000 páginas sintéticas, três repetições, workers, p95, memória, disco e
falhas por página em Windows limpo — continua `NOT_TESTED` e depende de
máquinas/corpus aprovados. Não foi inventado um requisito de memória, disco ou
desempenho. Estado: IMPLEMENTED/LOCAL_VERIFIED para o coletor; AP-20 e G-APP-2
continuam abertos.
## Checkpoint AP-20 — CI Windows verde após o baseline LOC-0 — 30/12/2026

O commit `6434e13` passou nos três workflows do repositório `dz23juridico/app`:
[Backend gates run 52574316846](https://github.com/dz23juridico/app/actions/runs/52574316846),
[Serviços nativos Windows run 52574316769](https://github.com/dz23juridico/app/actions/runs/52574316769)
e [Windows desktop run 52574317080](https://github.com/dz23juridico/app/actions/runs/52574317080),
todos com conclusão `success`. O job Windows comprovou testes desktop, preparação
dos serviços fixados, compilação do GoTrue, stage da pilha, criação do instalador
NSIS, auditoria de marca, auditoria de termos e upload do instalador.

O artefato `dz23-juridico-windows-local-installer` do run desktop foi publicado;
a validação anterior do mesmo pipeline encontrou o executável
`DZ23 Jurídico.IA Setup 0.1.0.exe`. Isso comprova o pacote e o CI, não a
homologação em uma máquina do proprietário.

Estado: `IMPLEMENTED/LOCAL_VERIFIED` para o coletor de baseline e para a cadeia
de empacotamento Windows, com CI verde. A LOC-0 continua aberta: ainda faltam a
prova em Windows limpo com 1.000, 5.000 e 20.000 páginas sintéticas, três
repetições, memória, disco, p95, workers e taxa de falha por página; também não
há limiares aprovados para máquina mínima/recomendada. Percentual oficial
indisponível até AP-10; G-APP-2 permanece aberto.
## Checkpoint AP-21/FON-14 — estado verificável do acervo local — 30/12/2026

O catálogo documental de fontes passou a registrar o repositório
`dz23juridico/leis-do-brasil` como `FON-14`, sem promovê-lo a fonte habilitada.
O registro informa o commit fixado, o SHA-256 do tarball, a licença MIT
observada e o fato de que a árvore atual contém somente `LICENSE`. Assim, o
plano não promete cobertura de leis, vigência ou citações a partir de um
repositório que ainda não tem corpus.

Evidências: `npm.cmd run check:plano` PASS (`Plano completo e coerente`; 8/8
testes); `git diff --check` PASS. A preparação permanece documental: licença do
futuro conteúdo, cobertura, vigência, indexação e revisão jurídica continuam
pendentes. Estado: `IMPLEMENTED/LOCAL_VERIFIED` para o registro de origem;
AP-21/G5 não encerrada.

## Checkpoint AP-10 — cálculo oficial de aceite — 30/12/2026

Foi criado `scripts/plano/calcular-progresso-pc.mjs` e o comando
`npm.cmd run progress:pc`. O cálculo considera somente linhas `MUST` em
`PASS` ou `CI_VERIFIED`, exclui apenas `RQ-53` quando `NAO_APLICAVEL` e
`POS_PILOTO`, exige nível de CI, SHA, evidência e data nas linhas verificáveis,
e mostra divergência quando há mais de um SHA. A matriz de telas continua
separada, conforme o §32.3.

Evidências no SHA desta fatia: os 3 testes do cálculo PASS; `npm.cmd run
check:matrizes` PASS (produto 246, telas 45, 7 testes); `npm.cmd run
check:plano` PASS (8 testes); `git diff --check` PASS. Estado atual calculado:
produto `0/207 = 0%`, telas `0/45` verificáveis. Isso não fecha AP-10 nem
qualquer portão: nenhuma linha MUST possui prova `PASS`/`CI_VERIFIED` ainda.

## Checkpoint AP-21/FON-14 — consulta local fail-closed — 30/12/2026

O módulo `programa/desktop/src/local/legal-knowledge.cjs` passou a expor
`readLegalKnowledge` e `searchLegalKnowledge`. A consulta só percorre um
manifesto validado como `corpus`, limita termo, arquivos, bytes e resultados, e
retorna `unavailable/corpus_not_available` para o snapshot atual
`license-only`. Não há rota externa, execução de conteúdo baixado ou citação
confirmada nesta fatia.

Evidências: `node --check` PASS; `npm.cmd test --prefix programa/desktop`
PASS (`103 passed`, `0 failed`, `5 skips previstos`); `git diff --check` PASS.
O cenário sintético de corpus foi usado apenas para testar a camada, não é
evidência de que o repositório público já contenha leis. AP-21/G5, indexação,
licença do corpus, vigência e revisão jurídica continuam abertos.

## Checkpoint CI AP-21/FON-14 — consulta local empacotável — 30/12/2026

O commit `d609203` passou nos três workflows do repositório `dz23juridico/app`:
[Backend gates run 52579229497](https://github.com/dz23juridico/app/actions/runs/52579229497),
[Serviços nativos Windows run 52579229324](https://github.com/dz23juridico/app/actions/runs/52579229324)
e [Windows desktop DZ23 run 52579229403](https://github.com/dz23juridico/app/actions/runs/52579229403),
todos com conclusão `success`. Isso comprova testes, empacotamento e auditorias
do CI; não comprova que o repositório de leis contenha corpus, nem homologação
jurídica ou consulta de leis reais.

## Checkpoint AP-21/FON-14 — ponte IPC local restrita — 30/12/2026

Foi adicionada a consulta somente leitura do acervo local ao preload do
desktop. O processo principal só atende a chamada em modo local, na janela
principal e com origem exatamente igual a `http://localhost:42815`; modo remoto,
popups e páginas do shell retornam `unavailable`. A resposta não expõe caminho
absoluto, limita a janela a 30 consultas por minuto e mantém o estado
`corpus_not_available` quando o snapshot fixado contém somente `LICENSE`.

Evidências no SHA desta fatia: suíte desktop `106 passed`, `0 failed`, `6
skips previstos`; auditoria de termos PASS; `check:plano` PASS (8/8);
`check:matrizes` PASS (7/7); `git diff --check` PASS. A consulta não é
homologação jurídica, não valida vigência e não comprova corpus real.

## Checkpoint AP-21/FON-14 — interface de pesquisa no programa — 30/12/2026

Foi criada a rota autenticada `/legal-research` e adicionada ao menu lateral
como `Pesquisa jurídica`. A tela chama a ponte local somente leitura, exibe
loading, validação, indisponibilidade no navegador/origem remota, acervo
`license-only`, vazio, erro, resultados e truncamento. Não abre aba externa,
não promete vigência e mostra a necessidade de conferência em fonte oficial.

Evidências: teste da tela `3/3 PASS`; typecheck frontend PASS; lint dos dois
arquivos novos PASS; build Next PASS e listou `○ /legal-research`; o lint do
`AppSidebar.tsx` completo continua com um achado preexistente em `setState`
dentro do efeito na linha 293, fora da alteração funcional desta fatia.

## Checkpoint CI AP-21/FON-14 — interface de pesquisa — 30/12/2026

O commit `0530d1e` passou no workflow aplicável de [Backend gates run
52587350407](https://github.com/dz23juridico/app/actions/runs/52587350407),
com os jobs de API e Plano/GOAL concluídos com `success`. Os workflows nativos
não foram acionados por esta alteração de frontend conforme os filtros do CI;
o build Next local é a evidência de compilação da rota.

## Checkpoint AP-21 — F0A-03/F0A-05/F0A-06 — 30/12/2026

Foram adicionados os documentos de preparação `docs/f0/F0A03_CUSTO_QUALIDADE_FONTES.md`,
`docs/f0/F0A05_ROPA_FLUXO_DADOS.md` e `docs/f0/F0A06_MODELO_AMEACAS_LOCAL.md`.
Eles registram critérios de custo/qualidade, inventário inicial de tratamento
e fronteiras/ameaças do programa local sem inventar preço, licença, cobertura,
base legal ou conformidade. O snapshot de leis continua `LICENSE_ONLY`.

Estado: `IMPLEMENTED/STATIC`; F0A-01, F0A-03, F0A-05 e F0A-06 ainda exigem
revisão independente, assessoria quando aplicável, evidência externa e
atualização após LOC-0 antes de qualquer aceite de AP-21 ou G-APP-2.

## Checkpoint AP-20 — rastreabilidade do baseline LOC-0 — 30/12/2026

O coletor `loc0-probe` passou a registrar modelo da CPU, versão do Node e a
quantidade de workers somente quando ela é fornecida pelo ensaio. Quando o
ensaio não informa workers, o campo fica `null`; não há inferência a partir do
número de CPUs. Isso prepara a evidência exigida pelo Plano Mestre sem declarar
capacidade, máquina mínima ou desempenho.

Evidências locais: `node --test programa/desktop/src/local/capacity.test.js`
PASS (3/3); `npm.cmd test --prefix programa/desktop` PASS (108 passed, 5
skips previstos); `node --check` dos módulos alterados PASS; `git diff --check`
PASS. A medição em Windows limpo com 1.000, 5.000 e
20.000 páginas, três repetições, p95 e taxa de falhas continua
`NOT_TESTED`; AP-20 e G-APP-2 permanecem abertos.

O primeiro build local do instalador revelou que o `electron-builder` apenas
avisava quando `programa/desktop/local-stack` estava ausente e ainda produzia
um executável incompleto. O script
`programa/desktop/scripts/dz23/verify-local-windows-package.mjs` agora bloqueia
esse caso antes do empacotamento, exigindo PostgreSQL, PostgREST, GoTrue,
migrações (diretório) e avisos das fontes. O artefato gerado antes desse portão
não é considerado instalador válido. O primeiro run Windows deste commit
revelou e confirmou a correção necessária: as migrações são um diretório, não
um arquivo.
## Checkpoint AP-20 — instalador local Windows com pacote completo — 30/12/2026

O commit `06d21b9` corrigiu o preflight para aceitar corretamente
`gotrue-migrations` como diretório e passou nos três workflows do repositório
`dz23juridico/app`: [Backend gates run 52592261322](https://github.com/dz23juridico/app/actions/runs/52592261322),
[Serviços nativos Windows run 52592261041](https://github.com/dz23juridico/app/actions/runs/52592261041)
e [Windows desktop run 52592261151](https://github.com/dz23juridico/app/actions/runs/52592261151),
todos com conclusão `success`. O workflow desktop confirmou testes, preparação
dos serviços nativos, compilação do aplicativo, criação do instalador NSIS,
auditoria de marca, auditoria de termos e upload do artefato.

O artefato `dz23-juridico-windows-local-installer` foi baixado e conferido:
`DZ23 Jurídico.IA Setup 0.1.0-ci-06d21b9.exe`, 500.068.126 bytes, SHA-256
`5600921A518F3C03AD39E21F394D0798527F768D4D1E1347BF077D61734569E1`. A
inspeção do pacote confirmou os serviços locais, as migrações GoTrue, os avisos
de fontes e a rota empacotada de pesquisa jurídica. Isso comprova o pacote e o
CI, não a homologação em Windows limpo pelo proprietário.

Estado: `IMPLEMENTED/CI_VERIFIED` para o preflight e a cadeia de empacotamento;
AP-20/LOC-0 continua aberta porque ainda faltam os ensaios exigidos com 1.000,
5.000 e 20.000 páginas sintéticas, três repetições, p95, memória, disco,
workers e taxa de falhas, além da abertura pelo proprietário. Percentual oficial
continua `0/207` no produto e `0/45` nas telas verificáveis; G-BASE e G-APP-2
permanecem abertos.

## Checkpoint AP-30a — atomicidade e reconciliação das filas — 30/12/2026

O commit `1bf5aa7` concluiu a correção focal da AP-30a sobre a base em
`369800b`: inventário e processamento mantêm página, tarefa, lease e fencing
token na mesma unidade transacional; repetição de enfileiramento preserva o
registro existente; reconciliação exige contexto autenticado e membership de
escrita; páginas alteradas depois do claim não são sobrescritas. O conflito de
inserção usa `DO NOTHING` seguido de `SELECT` com filtro de tenant, evitando
UPDATE artificial, lock exclusivo e WAL desnecessário; a decisão está
comentada para preservar a premissa READ COMMITTED.

Evidências locais: Ruff PASS; testes unitários do caminho de conflito `2/2
PASS`; suíte `apps/api/tests` coletada sem falhas, mas os cenários de integração
PostgreSQL ficaram `skip` por ausência de `DZ23_TEST_DATABASE_URL` neste
ambiente; `git diff --check` PASS. CI do SHA `1bf5aa7` PASS em
[Backend gates run 52599751315](https://github.com/dz23juridico/app/actions/runs/52599751315),
incluindo Plano/GOAL e API/lint/contratos/RLS PostgreSQL.

Revisão adversarial Qwen focalizada no SHA final: APROVADA, sem achado crítico
ou alto; recomendação média de teste do caminho de conflito foi atendida pelo
arquivo `apps/api/tests/test_page_queue_unit.py`. O parecer registra como
escopo futuro da AP-30b o limite de tentativas e dead-letter; isso não foi
promovido artificialmente nesta fatia. Estado: `IMPLEMENTED/CI_VERIFIED` no
escopo da AP-30a; AP-30b, teste de integração local com PostgreSQL e o portão
G-APP-2 continuam abertos.
## Checkpoint AP-31 — contrato seguro do OCR local — 30/12/2026

O adapter `apps/api/src/dz23_api/ocr.py` já executava o Tesseract com caminho
absoluto, `shell=False`, timeout, limite de saída e parsing TSV. A AP-31 recebeu
testes explícitos para esses contratos: rejeição de binário relativo, argumentos
sem shell, timeout encaminhado, parsing de confiança e recusa de saída acima do
limite. O comportamento de baixa confiança continua marcado como `ilegível` no
processamento de página; não é promovido a leitura automática.

Evidências locais no SHA `beffb3c`: Ruff PASS; recorte OCR/processamento/fila
`7/7 PASS`; suíte de testes da API coletada sem falhas, com integrações
PostgreSQL `skip` neste ambiente por falta de `DZ23_TEST_DATABASE_URL`; `git
diff --check` PASS. CI [Backend gates run 52600977352](https://github.com/dz23juridico/app/actions/runs/52600977352)
PASS, incluindo os testes unitários no runner Linux.

Estado: `IMPLEMENTED/CI_VERIFIED` para o contrato e os testes do adapter.
Ainda não fecha AP-31 nem G-APP-2: falta executar Tesseract real no Windows
limpo, comprovar o OCR em página escaneada em português e integrar a medição
LOC-0. A revisão jurídica e os limiares de aceite permanecem os do plano.

## Checkpoint AP-32 — rota autenticada da página — 30/12/2026

Foi adicionada a rota `GET /api/v1/casos/{case_id}/documentos/{document_id}/paginas/{page_number}`
em `apps/api/src/dz23_api/pages.py`. Ela exige `casos:read`, usa o tenant da
identidade autenticada na consulta, relaciona explicitamente caso, documento e
página, não diferencia recursos de outra empresa de uma página inexistente,
recusa upload incompleto, página ainda não pronta e storage remoto não
suportado, e não permite que `storage_key` escape da raiz local do tenant.
PDFs são renderizados sob demanda com o orçamento de pixels já configurado;
imagens são servidas com limite de 50 MiB. A resposta é `private, no-store` e
usa `nosniff`.

Arquivos: `apps/api/src/dz23_api/pages.py`, `main.py`, `storage.py` e
`apps/api/tests/test_pages.py`. O helper de caminho local ficou centralizado em
`storage.py` para a nova rota.

Evidências locais: `pytest apps/api/tests/test_pages.py -q` = 3/3 PASS;
Ruff no código/testes da API = PASS; suíte não-integração coletada sem falhas;
`npm.cmd run check:plano` = 8/8 PASS; `npm.cmd run check:matrizes` = 7/7 PASS;
`git diff --check` = PASS. Integrações PostgreSQL não foram executadas neste
ambiente por ausência de `DZ23_TEST_DATABASE_URL`; isso não é promovido a
PASS. O cálculo oficial continua `0/207 (0%)` produto e `0/45 (0%)` telas,
porque os requisitos ainda não têm linhas promovidas para `PASS/CI_VERIFIED` na
matriz.

Estado: `IMPLEMENTED/LOCAL_VERIFIED`; falta CI e revisão independente para
`CI_VERIFIED`. O acervo local de leis permanece preparado no programa, mas o
repositório fixado ainda está em `license-only`; portanto não há corpus
consultável até o dono publicar leis e atualizar commit/SHA com conteúdo real.

## Checkpoint AP-33 — aceite explícito de lacunas do inventário — 30/12/2026

A auditoria comparou o endpoint de inventário com §12.3 e encontrou que
`falhou`/`ilegivel` eram contados automaticamente. A correção criou a migração
`015_f2_10_inventory_acceptance`, com tabela `f209_inventory_acceptances`, RLS,
unicidade por documento/página, vínculo tenant-scoped com caso e trigger que
recusa aceite apontando para outro caso. A página `retirada por sigilo` passou a
ser um estado explícito. O endpoint só conta páginas falhas, ilegíveis ou
retiradas quando existe aceite; páginas `pronta` continuam contabilizadas sem
aceite. A escrita de aceite por rota da API não foi inventada: permanece
reservada à AP-23, que fornecerá o step-up MFA real.

Arquivos: `apps/api/migrations/015_f2_10_inventory_acceptance.up.sql`,
`015_f2_10_inventory_acceptance.down.sql`, `apps/api/src/dz23_api/inventory.py`
e `apps/api/tests/integration/test_f2_01_inventory_api.py`.

Evidências locais: testes direcionados `13/13 PASS`; Ruff e formatação PASS;
Plano `8/8 PASS`; Matrizes `7/7 PASS`; testes do acervo de leis `10/10 PASS`;
`git diff --check` PASS. O primeiro CI `52603205072` falhou por falta da
chave composta `(tenant_id, id)` usada pela FK da página; o commit `98280b7`
adicionou a chave de modo idempotente. O CI corrigido
[52603546495](https://github.com/dz23juridico/app/actions/runs/52603546495)
ficou verde, incluindo PostgreSQL RLS (`128 passed`).

Estado: `IMPLEMENTED/CI_VERIFIED` no escopo da contagem de inventário e da
migração. A AP-33 completa ainda depende dos limites de capacidade de RQ-17,
dos cenários completos de RQ-20 e da escrita de aceite com MFA da AP-23.

## Auditoria AP-34 — dependência real do gateway de IA — 30/12/2026

A busca no motor Python, no programa desktop e nos testes não encontrou fluxo
de conteúdo de autos entrando em um modelo nesta etapa. O código MCP existente
é um registro tenant-scoped de ferramentas e não recebe texto de autos nem
executa agente. Assim, não há consumidor legítimo para um suposto filtro de
prompt injection nesta fatia. Criar apenas uma função de detecção não fecharia
RQ-27b e daria evidência falsa de proteção.

Estado: `NOT_IMPLEMENTED_BY_DESIGN_DEPENDENCY`. A implementação deve entrar
com o gateway, envelope de conteúdo não confiável, limite de ferramentas e
testes adversariais da AP-55; nenhum dado real ou modelo externo foi usado.

## Checkpoint AP-21 / F0A-01 — preparação da revisão de licenças — 30/12/2026

Foi criado `docs/f0/F0A01_REVISAO_LICENCAS.md` como registro factual de
preparação. O documento separa licença de código, conteúdo/acervo,
dependências transitivas, atribuição e redistribuição; fixa os commits já
registrados no G1; marca `leis-do-brasil` como `LICENSE_ONLY`; e lista as
verificações LIC-01 a LIC-06 que ainda precisam de evidência.

Este checkpoint não atribui parecer independente, não fecha F0A-01/AP-21 e
não habilita qualquer fonte ou componente. O G1 existente continua sendo
`self-verified`; SBOM transitivo, inspeção do acervo, revisão independente e
aceite aplicável permanecem pendentes.

Evidência local: `git diff --check` e `npm.cmd run check:plano` devem ser
executados no SHA do commit desta preparação. Revisão independente e CI ainda
não foram atribuídos a este arquivo.

## Checkpoint AP-21 / FON-14 — validação do manifesto contra adulteração — 30/12/2026

Foi corrigida a fronteira de leitura de `programa/desktop/src/local/legal-knowledge.cjs`:
o manifesto `current.json` agora exige estado válido, hash de arquivo válido,
contagens coerentes com `contentStatus` e caminho canônico dentro do snapshot
fixado. Um manifesto que declara `corpus` para uma pasta contendo apenas
`LICENSE`, ou que aponta para uma pasta externa, passa a ser tratado como
inválido e não libera consulta local.

Arquivos: `programa/desktop/src/local/legal-knowledge.cjs` e
`programa/desktop/src/local/legal-knowledge.test.cjs`. Foram acrescentados dois
testes de falha de adulteração; eles não usam leis reais nem alteram o estado
do repositório externo.

Evidências locais: `node --check` PASS; testes focados `12/12 PASS`; suíte
desktop `110 PASS, 5 skips previstos, 0 FAIL`; `git diff --check` PASS;
`npm.cmd run check:plano` PASS (`8/8`); `npm.cmd run check:matrizes` PASS
(`7/7`). No SHA `060faa9`, os três workflows terminaram verdes: [Backend
gates 52605769854](https://github.com/dz23juridico/app/actions/runs/52605769854),
[Serviços nativos Windows 52605769815](https://github.com/dz23juridico/app/actions/runs/52605769815)
e [Windows desktop 52605769819](https://github.com/dz23juridico/app/actions/runs/52605769819).
Estado: `IMPLEMENTED/CI_VERIFIED` para esta correção de manifesto; a revisão
independente do requisito jurídico e a homologação do corpus continuam abertas.

O repositório `dz23juridico/leis-do-brasil` continua no commit
`3d3b51d7f45f8b6f8e0b4891da1c811fead495a5` e a consulta continua
`LICENSE_ONLY`/indisponível até existir corpus real e licença avaliada.

## Checkpoint AP-10b — inventário e vínculo de SBOM em preparação — 30/12/2026

Foi adicionada a primeira fatia verificável da NF-13: `scripts/seguranca/`
passou a inventariar os cinco `package-lock.json` efetivamente versionados do
programa e `apps/api/uv.lock`, sanitizar origens, preservar somente licenças
SPDX reconhecidas e exportar CycloneDX 1.5. O manifesto exige que o inventário
e o SBOM estejam vinculados ao SHA exato do checkout e registra o digest de
cada artefato. O workflow `.github/workflows/inventario.yml` executa a suíte e
guarda os artefatos temporários por sete dias.

Arquivos principais: `scripts/seguranca/inventario.mjs`,
`cyclonedx.mjs`, `manifesto-inventario.mjs`, `politica-ci.mjs`, testes
correspondentes, `docs/seguranca/POLITICA_CI.md` e o workflow de inventário.

Evidências locais: `npm.cmd run security:inventory:test` — `30/30 PASS`;
exportação real de inventário/SBOM e manifesto — PASS no SHA avaliado;
`git diff --check` — PASS. Estado: `IMPLEMENTED/LOCAL_VERIFIED` para
inventário/SBOM/vínculo. A NF-13 continua aberta: SAST, SCA, varredura de
segredos, verificação completa de licenças e revisão independente ainda não
estão implementados nem são declarados por este checkpoint.

## Checkpoint AP-10b — SAST CodeQL preparado — 30/12/2026

Foi adicionado `.github/workflows/codeql.yml` no repositório raiz. Ele usa
ações fixadas por SHA, executa CodeQL em JavaScript/TypeScript e Python, e
cobre `fatia/**`, `fase/**`, `main` e PRs direcionados a essas branches. O
workflow não recebe segredo nem executa código de autos.

Verificação local no SHA deste checkpoint: `git diff --check`, inventário
`30/30 PASS`, auditor do lockfile `50/50 PASS`, `check:plano` `8/8 PASS` e
`check:matrizes` `7/7 PASS`. O scanner Gitleaks encontrou
15 ocorrências no histórico e ocorrências em fixtures sintéticas do checkout;
nenhuma foi ignorada por caminho amplo. Portanto, este checkpoint é
`IMPLEMENTED/LOCAL_VERIFIED`: SAST e SCA foram preparados e suas suítes locais
passaram; NF-13, AP-10b e o portão G-APP-1 continuam abertos até o CI do SHA
entregue confirmar SCA, segredos, licenças, exemplos de falha e revisão
independente.

## Checkpoint AP-19a — instalador da prévia oficial — 29/12/2026

O instalador de demonstração permanece separado do programa real e abre diretamente
`programa/demo/PREVIA_APP.html`, sem tela de conexão ou endereço de servidor. A cópia
é byte a byte igual a `docs/plano/telas/PREVIA_APP.html`; ambas têm SHA-256
`EA9CABA150D07A537F148288F82894746BEFC00DFF73D1832792E3BC557CF921`.

Evidências locais no checkout da branch `fatia/ap-19e-nuvem-celular`, SHA `9db3467`:
`npm.cmd test --prefix programa/demo` — 4/4 PASS; `npm.cmd run e2e --prefix
programa/demo` — PASS para a prévia oficial, 217 endereços, busca, navegação, tema
e ausência de rede; `npm.cmd run dist:win --prefix programa/demo` — instalador
gerado; `programa/demo/dist/win-unpacked` contém `resources/app.asar`.

Instalador local: `programa/demo/dist/DZ23-Juridico-IA-DEMONSTRACAO-0.1.0-x64.exe`.
Ele é somente para demonstração restrita, com dados inventados, e não é release nem
o programa real. A demonstração tem 217/217 endereços navegáveis; isso não conta
como função pronta. Telas prontas do programa real: 0/217. A casca real ainda não
é declarada 100% fiel à prévia: faltam comparação visual tela a tela, estados,
responsividade, acessibilidade e revisão independente.

CI do SHA `9db3467`: `Backend gates`, `Inventário de componentes`, `Dependency
security audit`, `Secret scan` e `CodeQL` PASS. Estado: AP-19a
`IMPLEMENTED/LOCAL_VERIFIED`; G-BASE, G-APP-1 e a homologação visual continuam
abertos. Percentual oficial: `0/207 (0%)` do produto e `0/45 (0%)` das telas
aceitas, conforme a matriz vigente; a prévia demo não altera esses numeradores.
Estimativa: AP-19b começa após este checkpoint; a conclusão da casca real não tem
previsão confiável antes da comparação e revisão das 217 telas. Risco principal:
não confundir o instalador demo fiel com o programa real integrado.

## Checkpoint AP-19b — casca DZ23 substitui a moldura do Mike — 29/12/2026

Na rota principal `/dz23-program`, a autenticação e o motor permanecem os do
Mike, mas `MikeLayout` não monta mais `DesktopTitlebar` nem `AppSidebar`. A
interface entregue ao usuário é exclusivamente `DZ23ProgramShell`, com a marca,
menu, busca, ajuda, tema, Sofia, casos e fluxo de documentos do DZ23. A casca
usa o cliente real `programa/frontend/src/app/lib/mikeApi.ts`, com gateway
autenticado same-origin `/api` e cookie HttpOnly; não foi criada API paralela ou
mock de produção.

Arquivos alterados: `programa/frontend/src/app/(pages)/layout.tsx` e este
checkpoint. Evidências locais: `npm.cmd run typecheck` — PASS; ESLint focal nos
dois arquivos — PASS; teste focal `DZ23ProgramShell.test.tsx` — 6/6 PASS; build
Next — PASS, 50 páginas geradas; inspeção de código confirmou os contratos
`listProjects`, `createProject`, `getProjectDirectoryLevel` e
`uploadProjectDocuments` na casca. O teste visual autenticado contra o servidor
local não foi homologado porque a sessão/backend de teste estava indisponível e
respondeu `Couldn't check your session`; isso é `NOT_VERIFIED`, não PASS.

Estado: `IMPLEMENTED/LOCAL_VERIFIED`, não homologado visualmente. A demonstração
continua 217/217 endereços navegáveis e separada; o programa real continua
`0/217` telas aceitas como completas. Percentual oficial: `0/207 (0%)` do
produto e `0/45 (0%)` das telas aceitas. Estimativa: a próxima fatia deve
validar a casca em sessão autenticada e comparar as telas principais com a
prévia; prazo restante não é confiável sem essa sessão. Risco principal:
homologação visual autenticada e integração do restante das telas sem reabrir a
moldura legada.

Correção de robustez no mesmo checkpoint: a identificação da rota normaliza a
barra final, evitando que `/dz23-program/` volte acidentalmente à moldura do
Mike. Após a correção: typecheck PASS, ESLint focal PASS, `DZ23ProgramShell`
6/6 PASS e build Next PASS (50 páginas). A revisão multiagente foi solicitada,
mas não produziu parecer utilizável: os retornos chegaram truncados; Gemini
exigiu cobrança, DeepSeek retornou conteúdo inválido e Qwen expirou. Portanto,
revisão independente permanece `NOT_VERIFIED`.

## Checkpoint AP-19b — navegação alinhada à prévia — 29/12/2026

A navegação da casca real foi alinhada à estrutura visível da prévia oficial:
Sofia, Casos, Buscar em tudo, Trabalho jurídico, Escritório, Casos recentes,
Configurações e o controle Mostrar só o essencial. Tribunal Virtual, Áreas do
Direito, Contratos e pareceres e Revisão em tabela agora têm superfícies próprias
na casca e continuam marcadas como `Em planejamento`; nenhum desses botões
declara processamento jurídico que ainda não existe.

Arquivos: `programa/frontend/src/app/components/dz23/DZ23ProgramShell.tsx` e
`DZ23ProgramShell.test.tsx`. Evidências: typecheck PASS; ESLint focal PASS;
teste focal atualizado 7/7 PASS; build Next PASS no mesmo lote anterior (50
páginas); `git diff --check` PASS. A demonstração e o programa real continuam
separados, e a casca chama os contratos reais do `mikeApi` para casos e
documentos.

Estado: `IMPLEMENTED/LOCAL_VERIFIED`, sem homologação visual autenticada. Telas
reais aceitas: 0/217; demonstração: 217/217 endereços navegáveis. Percentual
oficial permanece `0/207 (0%)` do produto e `0/45 (0%)` das telas aceitas. A
comparação pixel a pixel, responsividade, zoom, axe e revisão independente ainda
estão pendentes. Risco principal: a estrutura visual está mais próxima da
prévia, mas ainda não prova equivalência completa de todas as 217 telas.

## Checkpoint AP-19b — superfície inicial alinhada à prévia — 29/12/2026

A tela inicial real foi reestruturada para a composição da prévia oficial:
saudação com marca DZ23, caixa de conversa da Sofia, ações rápidas em pílulas e
painel “Por onde começar” com quatro passos. As ações continuam ligadas à casca
real e aos contratos do Mike ou mostram o estado de planejamento; não foi
copiado dado de demonstração para o programa real.

Arquivos: `DZ23ProgramShell.tsx`, `DZ23ProgramShell.test.tsx` e
`programa/frontend/src/app/globals.css`. Evidências deste lote: typecheck PASS;
ESLint focal PASS; teste focal 7/7 PASS; build Next PASS com 50 páginas;
`git diff --check` PASS. O modo responsivo inclui reflow da composição e dos
passos em telas estreitas, mas ainda não substitui homologação manual em
desktop/tablet/celular.

Estado: `IMPLEMENTED/LOCAL_VERIFIED`, não homologado visualmente. Telas reais
aceitas permanecem 0/217; demonstração 217/217 endereços navegáveis. Percentual
oficial: `0/207 (0%)` do produto e `0/45 (0%)` das telas aceitas. Próxima
verificação: comparar a tela inicial e a navegação em sessão autenticada,
incluindo foco, zoom, contraste e estados de erro/vazio.

## Checkpoint AP-19b — cabeçalho da casca alinhado — 29/12/2026

O cabeçalho do programa real passou a seguir a prévia: mostra o título da tela
atual e ações textuais `Como usar esta tela` e `Buscar`, mantendo o alternador de
tema acessível. A mudança é apenas de apresentação; ajuda, busca e tema continuam
funcionais e não alteram os contratos do motor Mike.

Evidências: `DZ23ProgramShell.test.tsx` 7/7 PASS; ESLint focal PASS; typecheck
PASS; build Next PASS com 50 páginas; `git diff --check` PASS. Estado
`IMPLEMENTED/LOCAL_VERIFIED`; homologação visual autenticada ainda pendente.
Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas reais
completas `0/217`. Risco principal: a equivalência visual foi melhorada em
Sofia, navegação, início e cabeçalho, mas as demais telas ainda precisam da
comparação oficial contra a prévia.

## Checkpoint AP-19b — teclado e estado acessível da navegação — 29/12/2026

Foi acrescentada uma regressão de acessibilidade para a casca real: a ordem de
foco alcança Sofia, Casos e Buscar em tudo; Enter abre a busca; e o controle
Mostrar só o essencial anuncia `aria-pressed=false/true` ao alternar. A
implementação usa os botões semânticos já existentes, sem criar controles
fictícios nem alterar o motor Mike.

Arquivo alterado: `programa/frontend/src/app/components/dz23/DZ23ProgramShell.test.tsx`.
Evidências deste checkpoint: teste focal `DZ23ProgramShell.test.tsx` 8/8 PASS;
ESLint focal PASS; typecheck PASS; build Next PASS com 50 páginas; `git diff
--check` PASS. Axe, contraste medido e homologação visual autenticada seguem
`NOT_TESTED`/`NOT_VERIFIED` neste ambiente.

Estado: `IMPLEMENTED/LOCAL_VERIFIED`, ainda não homologado visualmente.
Percentual oficial permanece produto `0/207 (0%)`, telas aceitas `0/45 (0%)` e
telas reais completas `0/217`; a demonstração separada permanece `217/217`
endereços navegáveis. Estimativa: não é confiável calcular dias para 100% sem
fechar a homologação autenticada e decompor as 217 telas reais; próximo passo é
validar visualmente a casca em sessão autenticada e continuar a substituição
por tela, sem reintroduzir a moldura do Mike.

## Checkpoint AP-19b — Sofia ligada ao motor Mike — 29/12/2026

A caixa de mensagem da tela inicial deixou de produzir uma confirmação local.
Ela agora chama o contrato real `streamChat` de `mikeApi.ts`, envia a mensagem
como entrada do usuário e consome os `content_delta` pelo leitor SSE existente
`readSseFrames`. A casca mostra carregamento, resposta recebida e erro seguro;
nenhuma chave ou segredo é enviado pelo frontend e nenhuma API paralela foi
criada.

Arquivos alterados: `programa/frontend/src/app/components/dz23/DZ23ProgramShell.tsx`
e `DZ23ProgramShell.test.tsx`. Evidências: teste focal `DZ23ProgramShell.test.tsx`
9/9 PASS; ESLint focal PASS; typecheck PASS; build Next PASS com 50 páginas;
`git diff --check` PASS. A suíte completa permanece `NOT_VERIFIED` porque não
concluiu no ambiente após mais de 30 segundos e foi interrompida; isso não
rebaixa os checks focais, mas impede declarar regressão global PASS.

O CI remoto do checkpoint anterior `c590ef7` ficou verde: Secret scan,
Inventário, Dependency security, Backend gates e CodeQL concluídos com
`success`. Estado desta fatia: `IMPLEMENTED/LOCAL_VERIFIED`; homologação visual
autenticada e teste de resposta contra backend real continuam pendentes.
Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas reais
completas `0/217`; demonstração separada `217/217`. A próxima fatia deve
integrar a conversa persistida e os estados de sessão/erro no shell, depois
validar a composição visual em runtime autenticado.

## Checkpoint AP-19b — continuidade da conversa Sofia — 29/12/2026

O shell agora guarda o `chat_id` emitido pelo primeiro frame SSE `chat_id` e o
reutiliza nas mensagens seguintes. Isso mantém a conversa no chat persistido
pelo motor Mike, em vez de abrir uma conversa nova a cada envio. O teste focal
envia duas mensagens e verifica que a segunda usa o identificador retornado
pelo backend.

Evidências: `DZ23ProgramShell.test.tsx` 9/9 PASS; typecheck PASS; ESLint focal
PASS; `git diff --check` PASS. Esta fatia ainda não foi testada contra um
backend autenticado real neste ambiente; a prova usa o contrato de streaming
do frontend e permanece `LOCAL_VERIFIED`, não homologação de integração.

Percentuais deste checkpoint: indicador oficial do produto `0/207 (0%)`, telas
aceitas `0/45 (0%)`, telas reais completas `0/217`; demonstração separada
`217/217`. Progresso estimado da meta específica “casca DZ23 + motor Mike”:
`40%`, baseado nas partes implementadas e verificadas desta meta, sem alterar
o indicador oficial. Estimativa restante dessa meta: `3–6 dias úteis`, confiança
baixa a média; depende principalmente de sessão autenticada, homologação visual
e conversão das demais superfícies. O produto completo não tem prazo confiável
enquanto as 217 telas e seus critérios não forem decompostos e homologados.

## Checkpoint AP-19b — restauração do chat da Sofia — 29/12/2026

Na abertura da casca, o programa consulta `listChats({ limit: 1 })` e carrega o
detalhe da conversa mais recente com `getChat`. A última resposta da Sofia é
reexibida sem criar dados locais fictícios; se a restauração falhar, o usuário
recebe estado de erro explícito. O `chat_id` também continua sendo reutilizado
nos novos envios.

Arquivos alterados: `programa/frontend/src/app/components/dz23/DZ23ProgramShell.tsx`
e `DZ23ProgramShell.test.tsx`. Evidências: teste focal 10/10 PASS; typecheck
PASS; ESLint focal PASS; build Next PASS com 50 páginas; `git diff --check`
PASS. A verificação contra backend autenticado real permanece pendente.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta específica “casca DZ23 + motor Mike”: `45%`; estimativa restante `3–6 dias
úteis`, confiança baixa/média. CI do commit ainda será iniciado após o push;
revisão multiagente está em execução e não foi usada como aprovação.

## Checkpoint AP-19b — tela Conversa ligada à Sofia — 29/12/2026

A entrada “Conversa” deixou de ser um catálogo estático. Pela busca da casca,
ela abre uma superfície de conversa real que reutiliza o `chat_id`, chama
`streamChat` e exibe os deltas SSE e os estados de erro/carregamento. A tela
mantém o aviso de revisão humana e não apresenta conteúdo jurídico inventado.

Arquivos alterados: `programa/frontend/src/app/components/dz23/DZ23ProgramShell.tsx`
e `DZ23ProgramShell.test.tsx`. Evidências: teste focal 11/11 PASS; typecheck
PASS; ESLint focal PASS; build Next PASS com 50 páginas; `git diff --check`
PASS. A integração ainda não foi homologada contra backend autenticado real.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `50%`; estimativa restante `3–6 dias úteis`,
confiança baixa/média. Risco principal: as demais telas jurídicas e de
escritório ainda são estados de planejamento e a casca legada continua presente
fora de `/dz23-program`.

## Checkpoint AP-19b — conexões de IA sem promessa fictícia — 29/12/2026

A tela de conexões deixou de exibir botões desabilitados que sugeriam um OAuth
já disponível. A auditoria encontrou contratos reais do Mike para gerenciamento
de provedores/API keys, mas não encontrou um contrato homologado de OAuth direto
para ChatGPT ou Claude. A casca agora aponta para `/settings/byok`, área segura
existente do motor, e informa explicitamente que OAuth só será anunciado quando
existir contrato e homologação correspondentes.

Arquivos alterados: `programa/frontend/src/app/components/dz23/DZ23ProgramShell.tsx`
e `DZ23ProgramShell.test.tsx`. Evidências: teste focal 12/12 PASS; typecheck
PASS; ESLint focal PASS; build Next PASS com 50 páginas; `git diff --check`
PASS. Não foi declarado OAuth operacional.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `55%`; estimativa restante `3–6 dias úteis`,
confiança baixa/média. Risco principal: homologação autenticada e substituição
das superfícies legadas fora de `/dz23-program`.

## Checkpoint AP-19b — alias `/dz23` direcionado à casca real — 29/12/2026

O acesso direto a `/dz23` não reabre mais a antiga visão demonstrativa com
dados sintéticos e moldura legada. A rota agora redireciona para
`/dz23-program`, que é a entrada canônica da casca DZ23 integrada ao motor
Mike. A demonstração isolada em `programa/demo` não foi alterada.

Arquivo alterado: `programa/frontend/src/app/(pages)/dz23/page.tsx`. Evidências:
typecheck PASS; ESLint focal PASS; build Next PASS com 50 páginas;
`git diff --check` PASS. A validação de redirecionamento em navegador
autenticado ainda precisa ser executada; o build confirma a rota, não a
homologação de sessão.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `60%`; estimativa restante `3–6 dias úteis`,
confiança baixa/média. Principal risco: a maior parte das telas internas ainda
precisa ser migrada para a casca e homologada visualmente.

## Checkpoint AP-19b — Sofia vinculada ao contexto do caso — 29/12/2026

A etapa “Sofia do caso” deixou de ser um placeholder. Ao abrir um caso, a
conversa envia `project_id` para o contrato real `streamChat`, mantém um
`chat_id` próprio do caso e consome os deltas SSE. O shell não mistura a
conversa global da Sofia com o contexto de outro processo.

Arquivos alterados: `programa/frontend/src/app/components/dz23/DZ23ProgramShell.tsx`
e `DZ23ProgramShell.test.tsx`. Evidências: teste focal 13/13 PASS; typecheck
PASS; ESLint focal PASS; build Next PASS com 50 páginas; `git diff --check`
PASS. Uma resposta contra backend autenticado real ainda não foi homologada.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `65%`; estimativa restante `3–6 dias úteis`,
confiança baixa/média. Principal risco: inventário, provas, debate, peça e
aprovação ainda precisam de contratos reais e homologação, e várias telas
legadas continuam fora da casca canônica.

## Checkpoint AP-19b — restauração da Sofia por caso — 29/12/2026

Ao abrir a etapa “Sofia do caso”, a casca consulta `listProjectChats(caseId)`
e restaura o chat mais recente com `getChat`. A última resposta é exibida no
contexto daquele processo; falhas de restauração têm estado de erro explícito.
O envio posterior continua usando o `project_id` e o `chat_id` do caso.

Arquivos alterados: `programa/frontend/src/app/components/dz23/DZ23ProgramShell.tsx`
e `DZ23ProgramShell.test.tsx`. Evidências: teste focal 14/14 PASS; typecheck
PASS; ESLint focal PASS; build Next PASS com 50 páginas; `git diff --check`
PASS. Backend autenticado real e homologação visual continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `70%`; estimativa restante `3–6 dias úteis`,
confiança baixa/média. Principal risco: as etapas de provas, debate, peça,
citações e aprovação ainda precisam ser ligadas a contratos reais e testadas
com permissões/autos autorizados.

## Checkpoint AP-19b — busca de casos na casca — 29/12/2026

A busca da casca agora usa `searchProjectDirectory` do Mike, com limite de 20
resultados, abre o caso encontrado e apresenta erro explícito quando o motor não
responde. A busca de telas continua local; nenhum termo é colocado em link
externo. Evidências: teste focal `16/16 PASS`; build Next `PASS` com 50 páginas;
typecheck `PASS`; ESLint focal `PASS`; `git diff --check PASS`. CI remoto do
commit anterior `1c1f907` está verde em inventário, secret scan, dependências,
backend gates e CodeQL. Homologação autenticada e revisão independente seguem
pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `75%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: inventário completo, provas, debate,
peça, citações e aprovação ainda exigem contratos reais, permissões e
homologação, além da migração das superfícies legadas.

## Checkpoint AP-19b — quadro com permissões reais — 29/12/2026

O Quadro do caso deixou de exibir apenas blocos genéricos: consulta
`getProjectPeople` do Mike e mostra o responsável e as pessoas autorizadas,
sem ampliar, alterar ou inventar permissões. A resposta é associada ao
`caseId`, evitando exibir dados de outro caso durante a troca de seleção.
Evidências: teste focal `17/17 PASS`; typecheck `PASS`; ESLint focal `PASS`;
build Next `PASS` com 50 páginas; `git diff --check PASS`. O CI remoto do
`b33b809` está verde em todos os cinco workflows. Revisão independente e
homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `78%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: provas, debate, peça, citações e
aprovação ainda não têm integração funcional homologada nesta casca.

## Checkpoint AP-19b — paginação do inventário — 29/12/2026

O inventário de documentos passou a respeitar `documentsHasMore` do contrato
real do Mike. Quando há mais resultados, a casca oferece “Carregar mais
documentos” e busca a próxima página por `offset`, mantendo os documentos já
exibidos e sem declarar inventário completo prematuramente. Evidências: teste
focal `18/18 PASS`; typecheck `PASS`; ESLint focal `PASS`; build Next `PASS`
com 50 páginas; `git diff --check PASS`. O CI do commit anterior segue verde;
esta nova alteração ainda aguardará seus próprios workflows. Revisão
independente e homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `80%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: provas, debate, peça, citações e
aprovação ainda não têm contratos de domínio integrados nesta casca.

## Checkpoint AP-19b — fontes da Sofia no caso — 29/12/2026

As respostas da Sofia na casca agora consultam as `citations` retornadas pelo
chat persistido do Mike após o streaming. A interface mostra o nome da fonte e
a folha (`fls.`) quando o contrato fornece esses dados; quando não há citação,
declara que nenhuma página foi retornada, sem fabricar fonte. A mesma indicação
aparece na conversa global e na conversa vinculada ao caso. Evidências: teste
focal `18/18 PASS`, incluindo fonte com folha; typecheck `PASS`; ESLint focal
`PASS`; build Next `PASS` com 50 páginas; `git diff --check PASS`. CI do
`0c2ec9f` verde em inventário, secret scan, backend gates, dependências e
CodeQL. Revisão independente e homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `83%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: a maior parte de provas, debate, peça,
citações validadas e aprovação humana ainda não está integrada como domínio
operacional completo.

## Checkpoint AP-19b — histórico de versões dos autos — 29/12/2026

Cada documento do inventário agora pode expandir seu histórico real de versões
por `listDocumentVersions(documentId)`. A casca mostra número, origem e data da
versão, com carregamento e erro explícitos; não baixa, edita nem inventa uma
versão. Evidências: teste focal `19/19 PASS`; typecheck `PASS`; ESLint focal
`PASS`; build Next `PASS` com 50 páginas; `git diff --check PASS`. O CI do
`614ddc4` ainda será aguardado para esta nova alteração. Revisão independente e
homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `85%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: provas estruturadas, debate, peça,
citações validadas e aprovação humana ainda não têm fluxo operacional completo.

## Checkpoint AP-19b — revisões tabulares do caso — 29/12/2026

A etapa “Tabela” deixou de ser apenas informativa: consulta
`listTabularReviews(caseId, { limit: 20, includeStatus: true })` e lista as
revisões tabulares reais vinculadas ao caso, com estado, data e link para a tela
existente do Mike. A casca não cria nem edita resultados. A resposta é associada
ao `caseId` para não misturar casos. Evidências: teste focal `20/20 PASS`;
typecheck `PASS`; ESLint focal `PASS`; build Next `PASS` com 50 páginas;
`git diff --check PASS`. CI deste novo commit ainda será executado. Revisão
independente e homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `87%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: provas estruturadas, debate, peça,
citações validadas e aprovação humana continuam sem fluxo de domínio completo.

## Checkpoint AP-19b — leitura da memória autorizada do caso — 29/12/2026

A etapa “Memória” agora consulta `getProjectMemory(caseId)` e exibe somente o
estado real retornado pelo Mike: ativação, status, conteúdo, revisão, origem e
data de atualização. A resposta fica associada ao caso atual; não há edição,
persistência adicional ou fato inventado na casca. Evidências locais: teste
focal `22/22 PASS`; typecheck `PASS`; lint focal `PASS`; build Next `PASS` com
50 páginas; `git diff --check PASS`. A revisão independente e a homologação
autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `91%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: provas estruturadas, debate, peça,
citações validadas e aprovação humana ainda não têm fluxo de domínio completo.

## Checkpoint AP-19b — conversas persistidas no Debate — 29/12/2026

A etapa “Debate multi-IA” agora consulta `listProjectChats(caseId)` e lista as
conversas persistidas autorizadas, com título, data e link para a conversa real
do Mike. A casca não fabrica papéis, argumentos ou citações; informa essa
limitação explicitamente. O estado é indexado pelo `caseId`, evitando exibir
conversas de outro caso durante a troca. Evidências locais: teste focal
`23/23 PASS`; typecheck `PASS`; lint focal `PASS`; build Next `PASS` com 50
páginas; `git diff --check PASS`. Revisão independente e homologação
autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `93%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: debate multi-IA estruturado, provas,
peça, citações validadas e aprovação humana ainda não têm fluxo de domínio
completo.

## Checkpoint AP-19b — fontes citadas para conferência — 29/12/2026

A etapa “Provas” agora consulta as conversas persistidas do caso por
`listProjectChats(caseId)` e `getChat(chatId)`, reunindo somente as citações
retornadas pelo contrato do Mike. A interface mostra fonte, folha e trecho
quando disponíveis, com link para a conversa e aviso explícito de que citação
não é prova confirmada. O estado é associado ao `caseId`; nenhuma conclusão ou
prova é inventada. Evidências locais: teste focal `25/25 PASS`; typecheck
`PASS`; lint focal `PASS`; build Next `PASS` com 50 páginas;
`git diff --check PASS`. Revisão independente e homologação autenticada
permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: debate multi-IA estruturado, matriz de
provas, peça, citações validadas e aprovação humana ainda não têm fluxo de
domínio completo.

## Checkpoint AP-19b — atualização dos estados dos autos — 29/12/2026

A etapa de documentos ganhou a ação explícita “Atualizar estados”, que chama
`getDocumentStatuses(documentIds)` do Mike. Os status, tipo, páginas e páginas
sem texto retornados são aplicados somente aos documentos já carregados do caso
atual. O contrato existente mantém fallback para ambientes que ainda não
oferecem o endpoint em lote. Evidências locais: teste focal `24/24 PASS`;
typecheck `PASS`; lint focal `PASS`; build Next `PASS` com 50 páginas;
`git diff --check PASS`. Revisão independente e homologação autenticada
permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `95%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: debate multi-IA estruturado, provas,
peça, citações validadas e aprovação humana ainda não têm fluxo de domínio
completo.

## Checkpoint AP-19b — download autorizado dos autos — 29/12/2026

A lista de documentos do caso agora expõe `Baixar arquivo`, usando o contrato
existente `downloadDocumentFile`/`getDocumentFile` do Mike. O download é por
documento autorizado, impede dois downloads simultâneos na casca, informa
carregamento e exibe falha explícita; não foi criado visualizador nem rota nova.
Evidências locais: teste focal `21/21 PASS`; typecheck `PASS`; build Next
`PASS` com 50 páginas; `git diff --check PASS`. O lint global permanece
`FAIL` por 99 erros preexistentes fora da fatia; não foi mascarado. O CI do SHA
`0553682` está verde nos cinco workflows (Backend gates, Secret scan, CodeQL,
auditoria de dependências e inventário de componentes). Revisão independente e
homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `89%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: provas estruturadas, debate, peça,
citações validadas e aprovação humana continuam sem fluxo de domínio completo.

## Checkpoint AP-19b — materiais reais para Ângulos — 29/12/2026

A etapa Ângulos deixou de exibir blocos genéricos: agora reúne conversas
persistidas e revisões tabulares já vinculadas ao caso, usando somente
`listProjectChats(caseId)` e o catálogo real de revisões carregado pelo shell.
Os links abrem os materiais autorizados do Mike; a interface informa que eles
não são prova confirmada nem conclusão jurídica. Pedidos, Peça e Aprovações
continuam sem implementação de domínio porque não foi encontrado contrato real
correspondente no Mike. Evidências locais: teste focal `26/26 PASS`; typecheck
`PASS`; lint focal `PASS`; build Next `PASS` com 50 páginas; `git diff --check`
`PASS`. Revisão independente e homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — redução do bundle do Word add-in — 29/12/2026

O alias `lucide-react$` do Webpack forçava o entrypoint CommonJS completo da
biblioteca, apesar dos imports nomeados dos ícones. A remoção permitiu o
tree-shaking do entrypoint compatível e reduziu o bundle inicial do task pane
de aproximadamente `1,58 MiB` para `1,02 MiB` (cerca de `35%`), sem alterar as
interfaces dos componentes.

Evidências locais: typecheck do add-in (`app` + `e2e`) `PASS`; build de
produção com os dois URLs do DZ23 `PASS`; manifesto gerado `PASS`; bundle
medido pelo output do Webpack `1,02 MiB`; `git diff --check` `PASS`. Ainda há
um chunk de editor de aproximadamente `582 KiB` e avisos de performance do
Webpack, registrados para uma otimização posterior. Revisão independente e
homologação do Office continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — correção do audit gate do Word add-in — 29/12/2026

O audit gate do Word add-in estava falhando por `html-minifier-terser` no
grafo de desenvolvimento, com o advisory alto `GHSA-8hjf-fpv2-qp3w`. A
dependência `html-webpack-plugin` foi removida e substituída por um plugin
local mínimo (`StaticHtmlShellPlugin`) que injeta os assets emitidos nos três
HTMLs existentes, sem minificador vulnerável. O contrato dos nomes de saída
(`taskpane.html`, `commands.html` e `oauth-dialog.html`) foi preservado.

Evidências locais: `node ..\\scripts\\audit-gate.mjs` `PASS` com `22`
advisories high/critical allowlisted; `npm ls html-minifier-terser --all`
sem instalação; typecheck do add-in (`app` + `e2e`) `PASS`; build de produção
com `REACT_APP_WEB_APP_URL=https://dz23juridico.com.br` e
`WORD_ADDIN_PUBLIC_URL=https://dz23juridico.com.br` `PASS`; manifesto gerado
sem localhost e com os URLs do DZ23; `git diff --check` `PASS`. O build
emitiu apenas avisos de tamanho de bundle, que permanecem como risco de
performance. Revisão independente e homologação do Office continuam
pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — modal de recorte de imagem — 29/12/2026

O modal compartilhado de recorte para foto de perfil e logotipo foi localizado
para português do Brasil: breadcrumbs, salvar/remover, erros de preparação e
leitura, instrução de posicionamento, zoom e pré-visualização. O contrato de
crop, limites de zoom, remoção e callback de salvamento permaneceu inalterado.

Evidências locais: `ProfilePhotoSettings.test.tsx` `7/7 PASS`; ESLint focal
`PASS`; typecheck `PASS`; build Next `PASS` com 50 páginas; `git diff --check`
`PASS`. A validação de tipo/tamanho de arquivo ainda usa mensagens da
biblioteca existente em inglês e não foi alterada nesta fatia. Revisão
independente e homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — foto de perfil — 29/12/2026

A linha de foto de perfil nas configurações foi localizada para português do
Brasil: título, descrição, envio, edição e mensagem de erro recuperável. O
modal de recorte compartilhado não foi alterado nesta fatia; seus rótulos
continuam sendo uma pendência separada e explícita.

Evidências locais: `ProfilePhotoSettings.test.tsx` `7/7 PASS`; ESLint focal
`PASS`; typecheck `PASS`; build Next `PASS` com 50 páginas; `git diff --check`
`PASS`. Revisão independente e homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — seletor de área do projeto — 29/12/2026

O seletor de área de atuação do projeto foi localizado para português do
Brasil. A opção “Outra”, que já tinha tratamento de estado mas não era
renderizada no menu, foi adicionada sem duplicar a opção de domínio. O campo
personalizado agora pode ser aberto, preenchido e mantém o valor digitado para
ser enviado ao callback existente.

Evidências locais: teste focal novo `ProjectPracticeField.test.tsx` `1/1
PASS`; ESLint focal `PASS`; typecheck `PASS`; build Next `PASS` com 50 páginas;
`git diff --check` `PASS`. Revisão independente e homologação autenticada
continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização da personalização — 29/12/2026

Os campos compartilhados de personalização foram localizados para português do
Brasil: título profissional, contexto profissional, áreas de atuação,
jurisdição, estados “não definido”, seleção de outra área/jurisdição e ação de
voltar. Os valores persistidos e enviados ao backend não foram traduzidos:
nomes de áreas, países e identificadores de domínio continuam intactos.

Evidências locais no SHA deste checkpoint: testes focais
`PersonalisationFields.test.tsx` + `onboarding/practice/page.test.tsx`
`22/22 PASS`; ESLint focal `PASS`; typecheck `PASS`; build Next `PASS` com 50
páginas; `git diff --check` `PASS`. Revisão independente e homologação
autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização completa do campo de chave — 29/12/2026

O `ApiKeyField`, usado pelo modal e por configurações, recebeu localização das
ações Salvar/Salvando/Salvo e Remover, mostrar/ocultar chave, retry seguro,
mensagens de falha de salvar/remover e estado de chave não alterada. A máscara,
limpeza do segredo após sucesso, MFA step-up, validações de campos auxiliares e
contratos de persistência foram preservados. Os testes continuam verificando
que nenhum segredo salvo é retornado ou reutilizado indevidamente.

Evidências locais: testes focais `22/22 PASS`; ESLint focal `PASS`; typecheck
`PASS`; build Next `PASS` com 50 páginas; `git diff --check` `PASS`. Revisão
independente externa e homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — moldura do modal de provedores — 29/12/2026

A moldura do modal compartilhado de provedor foi localizada: breadcrumb padrão
“Provedores de modelos”, estado “Ativado” e ação destrutiva “Limpar”. O campo
de segredo `ApiKeyField` foi preservado nesta fatia porque é compartilhado por
vários fluxos e possui suíte própria; sua localização completa será uma fatia
separada, com atualização de todos os testes de recuperação e MFA.

Evidências locais: testes de provedores `10/10 PASS`; typecheck `PASS`; build
Next `PASS` com 50 páginas; `git diff --check` `PASS`. ESLint focal da moldura
`PASS`. Revisão independente externa e homologação autenticada continuam
pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização de provedores pessoais — 29/12/2026

O componente compartilhado de chaves pessoais recebeu a localização dos
provedores salvos/disponíveis, ações de adicionar e gerenciar, alternância de
uso, seleção de provedor e mensagens de falha. A mesma superfície é usada no
onboarding e em Configurações; seus contratos de API, seleção de provedores e
regras de oferecimento permaneceram inalterados.

Evidências locais: testes focais `10/10 PASS`; ESLint focal `PASS`; typecheck
`PASS`; build Next `PASS` com 50 páginas; `git diff --check` `PASS`. O modal
detalhado de chave de cada provedor ainda possui textos próprios fora desta
fatia. Revisão independente externa e homologação autenticada continuam
pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização do onboarding de modelos — 29/12/2026

A etapa de conexão de modelos recebeu a localização do título, descrições
condicionais de chaves/provedores e ações Voltar/Concluir, incluindo o estado
de processamento. A lógica de chaves pessoais, modelos fornecidos pelo
ambiente, organização aceita, conclusão do onboarding e redirecionamento foi
preservada.

Evidências locais: teste focal `16/16 PASS`; ESLint focal `PASS`; typecheck
`PASS`; build Next `PASS` com 50 páginas; `git diff --check` `PASS`. A área
compartilhada de cadastro de provedores ainda possui rótulos em inglês e não
foi alterada nesta fatia. Revisão independente externa e homologação
autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização das etapas de onboarding — 29/12/2026

As etapas de atuação jurídica e convites da organização receberam a
localização dos títulos, descrições, navegação, ações Continuar/Voltar/Pular,
estados de salvamento e mensagens já localizadas do componente de convites.
Foram preservados o fluxo de aceite, a consulta de convites, o armazenamento
do workspace e os redirecionamentos entre as etapas. O seletor interno de
campos de personalização ainda contém rótulos em inglês e ficou explicitamente
fora desta fatia para não misturar sua superfície compartilhada com outros
fluxos.

Evidências locais: testes focais `19/19 PASS`; ESLint focal `PASS`; typecheck
`PASS`; build Next `PASS` com 50 páginas; `git diff --check` `PASS`. Revisão
independente externa e homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização do onboarding de perfil — 29/12/2026

A primeira tela do onboarding foi localizada para português do Brasil: título,
descrição, campos Nome e Organização, botão Continuar, estado Salvando e
mensagem de falha. O salvamento, recarga do perfil, contagem dinâmica das
etapas e redirecionamento para a próxima etapa foram preservados.

Evidências locais: teste focal `4/4 PASS`; ESLint focal `PASS`; `git diff
--check` `PASS`. Revisão independente externa e homologação autenticada
continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização e robustez da verificação MFA — 29/12/2026

A página de verificação MFA e o popup reutilizado receberam textos visíveis em
pt-BR para código, autenticador, carregamento, erro, suporte, cancelamento e
confirmação. A lógica de MFA, seleção de fator, cancelamento durante a
verificação e redirecionamento foram preservados. Também foi corrigida a
dependência do efeito de foco do campo de seis dígitos para eliminar um aviso
do ESLint sem alterar o comportamento.

Evidências locais: testes focais `6/6 PASS`; ESLint focal `PASS` sem warnings;
typecheck `PASS`; build Next `PASS` com 50 páginas; `git diff --check` `PASS`.
Revisão independente externa e homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização de organizações — 29/12/2026

A tela de organizações recebeu a localização dos textos visíveis do fluxo
principal: título, criação, estados vazio/erro, retry, convites, aceitar,
recusar, gerenciamento, troca de organização e contagem de membros. Os
contratos de API, permissões, navegação e comportamento de convite foram
preservados. A modal de criação mantém textos internos ainda não cobertos por
esta fatia e permanece registrada como pendência de localização posterior.

Evidências locais: teste focal `21/21 PASS`; ESLint focal `PASS`; typecheck
`PASS`; build Next `PASS` com 50 páginas; `git diff --check` `PASS`. Revisão
independente externa e homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização do cadastro — 29/12/2026

As telas de cadastro, confirmação de e-mail e definição de senha receberam
textos visíveis e mensagens de usuário em pt-BR. A política de senha, a
confirmação por e-mail, a atualização de sessão e os redirecionamentos foram
preservados.

Evidências locais: testes focais `20/20 PASS`; ESLint focal `PASS`; typecheck
`PASS`; build Next `PASS` com 50 páginas; `git diff --check` `PASS`. Revisão
independente externa e homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — localização do login corporativo — 29/12/2026

A tela de login corporativo (SSO) recebeu textos visíveis e mensagens de erro
classificadas em pt-BR: título, e-mail, continuar, nova tentativa, suporte e
retorno para login. O fluxo de SSO, a rota de destino e o contrato da API não
foram alterados.

Evidências locais: teste focal `3/3 PASS`; ESLint focal `PASS`. A revisão
independente externa e a homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — recuperação do histórico de versões — 29/12/2026

O histórico de versões dos autos agora oferece `Tentar novamente` quando a
consulta ao Mike falha. A nova leitura usa o mesmo documento autorizado e só
exibe versões retornadas pelo contrato; não há alteração do arquivo nem
criação de versão local. Evidências locais: teste focal `36/36 PASS`; typecheck
`PASS`; lint focal `PASS`; build Next `PASS` com 50 páginas; `git diff --check`
pendente até o commit. Revisão independente e homologação autenticada
permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — recuperação da Revisão tabular — 29/12/2026

A tela Tabela do caso agora permite nova tentativa quando o catálogo de
revisões tabulares falha. A consulta continua limitada ao `caseId` atual e a
interface só abre revisões que o Mike retornou; não há geração nem edição
fictícia. Evidências locais: teste focal `35/35 PASS`; typecheck `PASS`; lint
focal `PASS`; build Next `PASS` com 50 páginas; `git diff --check` pendente até
o commit. Revisão independente e homologação autenticada permanecem
pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — recuperação de Memória e Quadro — 29/12/2026

As telas Memória do caso e Quadro agora mostram falha de leitura e oferecem
nova tentativa. A repetição usa novamente `getProjectMemory(caseId)` ou
`getProjectPeople(caseId)`, sem reutilizar resultado de outro caso e sem
alterar permissões pela interface. Evidências locais: teste focal `34/34
PASS`; typecheck `PASS`; lint focal `PASS`; build Next `PASS` com 50 páginas;
`git diff --check` pendente até o commit. Revisão independente e homologação
autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — recuperação de Debate e Fontes — 29/12/2026

Debate e Fontes para conferir agora exibem erro explícito e permitem nova
tentativa após falha transitória na leitura das conversas autorizadas do Mike.
No caso de Fontes, a nova tentativa refaz também a leitura dos detalhes e só
exibe citações retornadas; uma citação continua marcada como não confirmada.
Evidências locais: teste focal `32/32 PASS`; typecheck `PASS`; lint focal
`PASS`; build Next `PASS` com 50 páginas; `git diff --check` pendente até o
commit. Revisão independente e homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — nova tentativa dos materiais de Ângulos — 29/12/2026

Quando a consulta de conversas do caso falha, a tela Ângulos agora mostra o
erro e oferece `Tentar carregar conversas novamente`. A nova tentativa repete
somente a leitura autorizada de conversas; não apaga revisões ou outros
materiais já disponíveis. Evidências locais: teste focal `30/30 PASS`; typecheck
`PASS`; lint focal `PASS`; build Next `PASS` com 50 páginas; `git diff --check`
pendente até o commit. Revisão independente e homologação autenticada
permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — acessibilidade do carregamento dos autos — 29/12/2026

O painel do caso agora expõe `aria-busy` enquanto o diretório autorizado dos
autos está sendo consultado. O estado visual “Carregando documentos…” e o
estado sem conteúdo permanecem separados, permitindo que leitores de tela
identifiquem que a consulta ainda não terminou. Evidências locais: teste focal
`29/29 PASS`; typecheck `PASS`; lint focal `PASS`; build Next `PASS` com 50
páginas; `git diff --check` pendente até o commit. Revisão independente e
homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — isolamento ao trocar de caso — 29/12/2026

A casca agora remonta `CaseFlow` quando o `caseId` muda e inicia o novo caso em
estado de carregamento, evitando que autos, versões, erros ou download do caso
anterior permaneçam visíveis enquanto o diretório autorizado do novo caso é
consultado. O teste troca entre dois casos sintéticos e confirma que o arquivo
do primeiro não permanece na tela. Evidências locais: teste focal `28/28 PASS`;
typecheck `PASS`; lint focal `PASS` após corrigir a primeira implementação;
build Next `PASS` com 50 páginas; `git diff --check` pendente até o commit.
Revisão independente e homologação autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.

## Checkpoint AP-19b — estados de carregamento em Ângulos — 29/12/2026

A tela Ângulos agora diferencia carregamento, erro e vazio das revisões
tabulares, sem esconder conversas disponíveis quando o catálogo de revisões
falha. A correção usa o estado já carregado por `listTabularReviews` e mantém
os materiais vinculados ao caso. Evidências locais: teste focal `27/27 PASS`;
typecheck `PASS`; lint focal `PASS`; build Next `PASS` com 50 páginas;
`git diff --check` pendente até o commit. Revisão independente e homologação
autenticada permanecem pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Progresso estimado da
meta “casca DZ23 + motor Mike”: `97%`; estimativa restante `2–5 dias úteis`,
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.
## Checkpoint AP-19b — CI completo do histórico de versões — 29/12/2026

O commit `1fe6328a83bc8aa5851c5720db20c70f19d57cf6` está sincronizado com
`origin/fatia/ap-19e-nuvem-celular`. A verificação de proteção anterior ao
push encontrou `forbidden_count=0` e `overlap_count=0`. No SHA atual, os cinco
workflows exigidos concluíram com sucesso: Backend gates, Secret scan,
Inventário de componentes, Dependency security audit e CodeQL (Python e
JavaScript/TypeScript). Isso fecha o CI do checkpoint, mas não substitui
homologação visual, E2E autenticado ou revisão independente.

Percentual oficial permanece `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; a demonstração separada permanece `217/217` e não
conta como produto pronto. Indicador operacional da casca: `97%`, com
estimativa de `2–5 dias úteis` para a casca, confiança baixa/média. O
principal risco continua sendo a ausência de contratos comprovados para
pedidos, peça, citações validadas e aprovação humana.

## Checkpoint AP-19b — localização da autenticação e convites — 29/12/2026

A casca de autenticação recebeu a tradução dos textos visíveis dos botões
Google e SSO, convites de organização e popup de aviso. OAuth, SSO, rotas,
contratos, foco, Escape e atributos de acessibilidade foram preservados.

Evidências locais: testes focais `37/37 PASS` abrangendo login, Google, SSO,
convites e popup; ESLint focal `PASS`; typecheck `PASS`; build Next `PASS` com
50 páginas; `git diff --check` `PASS`. Revisão independente externa e
homologação autenticada continuam pendentes.

Percentual oficial: produto `0/207 (0%)`; telas aceitas `0/45 (0%)`; telas
reais completas `0/217`; demonstração separada `217/217`. Indicador operacional
da casca: aproximadamente `97%`; estimativa restante `2–5 dias úteis`, com
confiança baixa/média. Principal risco: contratos de domínio para pedidos,
peça, citações validadas e aprovação humana ainda não estão comprovados.
