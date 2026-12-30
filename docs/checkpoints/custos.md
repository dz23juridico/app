# Custo de IA por fatia

| Fatia | Provedor | Estimado | Real | Observação |
|---|---|---|---|---|
| AP-01 | Qwen qwen3.8-flash, duas rodadas | Não informado | Não informado | Revisão documental adversarial, sem aprovação; cópia exata verificada por árvore/lista conforme exceção do GOAL. |
| AP-00 | Qwen `qwen3.8-flash`, 2 chamadas | Valor não informado pelo provedor | Não informado | Duas respostas válidas; sem estimativa monetária para calcular multiplicador. |
| AP-00 | Antigravity | Valor não informado pelo provedor | Não informado | Duas tentativas sem parecer válido, ambas exit 3; custo não informado. |
| AP-01 | Qwen qwen3.8-flash, terceira rodada | Não informado | Não informado | Aprovada no alvo 7236aa4; nova conferência das correções em andamento. |
| AP-01 | Antigravity, duas tentativas | Não informado | Não informado | Sem parecer após timeout de 180 segundos em cada tentativa. |
| AP-01 | Qwen, rodadas posteriores até aprovação em b5bf2da | Não informado | Não informado | Rodada parcial com falha de contexto repetida com contexto completo; última saída 0. |
| AP-21a | Qwen, duas rodadas; Antigravity, duas tentativas | Não informado | Não informado | Qwen aprovado; Antigravity sem parecer após timeout. |
| AP-10 extrator | Qwen, três tentativas | Não informado | Não informado | Timeout de rede sem parecer; integração pendente. |
| AP-04 | Execução local e CI planejado | Não informado | Não consumido externamente neste checkpoint | Build local e auditoria executados; Qwen, Antigravity e Claude ainda não foram chamados para a revisão formal. |
| AP-11 | Execução local e CI planejado | Não informado | Não consumido externamente neste checkpoint | Tradução da casca e reteste local; revisores formais ainda não chamados. |
| AP-12 | Qwen CLI `qwen3.8-flash` | Não informado | Não informado | Revisão independente iniciada; o CLI local está autenticado conforme a sessão disponível, mas o provedor não exibiu custo. |
| AP-12 | Claude sessão independente | Não informado | Não informado | Revisão somente leitura iniciada em modo plan; custo não informado pelo provedor. |
| AP-12 | Antigravity | Não informado | Não consumido | Executável indisponível nesta sessão; nenhuma chamada válida foi realizada. |
| AP-13 | Gemini CLI | Não informado | Não informado | Chamada em modo plan recusada pelo provedor com HTTP 402 por créditos esgotados; sem consumo confirmado nesta sessão. |
| AP-14 | Qwen `qwen3.8-flash`, Antigravity e Claude | Não informado | Não informado | Revisão formal ainda não concluída; Qwen não retornou parecer no timeout e Antigravity não está disponível nesta sessão. |
| AP-15 | Qwen `qwen3.8-flash`, Antigravity e Claude | Não informado | Não informado | Prévia visual local; revisões formais ainda não concluídas e nenhum custo foi informado. |
| AP-16 | Qwen `qwen3.8-flash`, Antigravity e Claude | Não informado | Não informado | Contratos e prévia local; revisões formais ainda não concluídas e nenhum custo foi informado. |
| AP-17 | Qwen `qwen3.8-flash`, Antigravity e Claude | Não informado | Não informado | Painel local de orientação; revisões formais ainda não concluídas e nenhum custo foi informado. |
| AP-18 / G-APP-1 | Qwen, Antigravity e Claude | Não informado | Não informado | Auditoria de portão sem aprovação; revisões e homologação abrangente ainda pendentes. |
| AP-19a | Execução local e testes de fronteira | Não informado | Não consumido externamente neste checkpoint | Casca demo isolada; instalador ainda precisa ser gerado. Revisões externas não concluídas. |
| AP-10 cálculo de aceite | Execução local | Não informado | Não consumido externamente neste checkpoint | Utilitário de progresso e testes unitários; nenhuma linha foi promovida para PASS/CI_VERIFIED. |
| AP-21/FON-14 consulta local | Execução local | Não informado | Não consumido externamente neste checkpoint | Camada fail-closed e testes sintéticos; não habilita consulta do snapshot license-only. |
| AP-21/FON-14 ponte IPC local | Execução local | Não informado | Não consumido externamente neste checkpoint | Preload e handler restritos por origem/modo/janela, limite de consultas e testes locais; revisor externo não executado. |
| AP-21/FON-14 interface de pesquisa | Execução local | Não informado | Não consumido externamente neste checkpoint | Rota `/legal-research`, estados de indisponibilidade e resultados relativos; build e testes locais, sem revisão externa. |
| AP-21/FON-14 CI da interface | GitHub Actions | Não informado | Não consumido externamente neste checkpoint | Backend gates run 52587350407 verde; workflows nativos não acionados por filtro de caminho. |
| AP-21 F0A-03/F0A-05/F0A-06 | Execução local | Não informado | Não consumido externamente neste checkpoint | Preparação documental de custo/qualidade, ROPA e ameaças; sem consulta paga, dado real ou parecer jurídico. |
| AP-19b busca de casos | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Integração com `searchProjectDirectory`; sem provedor externo, dado real ou segredo. |
| AP-19b quadro de permissões | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Integração com `getProjectPeople`; dados apenas do contrato autenticado do Mike. |
| AP-19b paginação do inventário | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Uso de paginação já prevista no contrato do diretório; sem provedor externo ou dado real. |
| AP-19b fontes da Sofia | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Leitura das citações já retornadas pelo chat; sem nova API ou provedor externo. |
| AP-19b histórico de versões | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Consulta ao endpoint de versões já existente no Mike; sem download, provedor externo ou dado real. |
| AP-19b revisões tabulares | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Consulta ao catálogo de revisões do Mike filtrada por caso; sem geração, provedor externo ou dado real. |
| AP-19b download autorizado dos autos | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Reutilização de `getDocumentFile` do Mike; sem novo provedor, dado real ou segredo. |
| AP-19b leitura da memória autorizada do caso | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Reutilização de `getProjectMemory` do Mike; sem novo provedor, dado real ou segredo. |
| AP-19b conversas persistidas no Debate | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Reutilização de `listProjectChats` do Mike; sem novo provedor, dado real ou segredo. |
| AP-19b atualização dos estados dos autos | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Reutilização de `getDocumentStatuses` do Mike; sem novo provedor, dado real ou segredo. |
| AP-19b fontes citadas para conferência | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Reutilização de `listProjectChats` e `getChat` do Mike; sem novo provedor, dado real ou segredo. |
| AP-19b materiais reais para Ângulos | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Reutilização de conversas e revisões tabulares do Mike; sem novo provedor, dado real ou segredo. |
| AP-19b estados de carregamento em Ângulos | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Ajuste de estados da interface; sem novo provedor, dado real ou segredo. |
| AP-19b isolamento ao trocar de caso | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Remount por identidade do caso; sem novo provedor, dado real ou segredo. |
| AP-19b acessibilidade do carregamento dos autos | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Sinalização `aria-busy` no painel do caso; sem novo provedor, dado real ou segredo. |
| AP-19b nova tentativa dos materiais de Ângulos | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Nova leitura do contrato existente de conversas; sem novo provedor, dado real ou segredo. |
| AP-19b recuperação de Debate e Fontes | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Nova tentativa sobre contratos existentes de conversas e citações; sem novo provedor, dado real ou segredo. |
| AP-19b recuperação de Memória e Quadro | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Nova tentativa sobre contratos existentes de memória e pessoas; sem novo provedor, dado real ou segredo. |
| AP-19b recuperação da Revisão tabular | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Nova tentativa sobre o catálogo existente de revisões; sem novo provedor, dado real ou segredo. |
| AP-19b recuperação do histórico de versões | Execução local e CI já configurado | Não informado | Não consumido externamente neste checkpoint | Nova tentativa sobre `listDocumentVersions`; sem novo provedor, dado real ou segredo. |
| AP-11b tradução do suporte | Execução local + agentes nativos da sessão | Não informado | Sem cobrança externa confirmada | Locke trabalhou somente na página de suporte; Nietzsche auditou o componente de conta sem editar. Nenhuma API externa, dado real ou segredo foi usado. |
