# ADENDO, versão 2: o HTML é o modelo base do programa

**Para:** Codex, orquestrador do DZ23 Jurídico.IA
**De:** dono do projeto
**Vale a partir de agora e substitui a versão 1.** Onde este texto discordar do GOAL sobre a ordem das telas, vale este texto. O resto do GOAL e do plano continua igual.

## 1. O que eu quero

**`docs/plano/telas/PREVIA_APP.html` é o modelo base do projeto.** Quero todas as funções, o desenho e a disposição **exatamente** como estão nele. Não resuma, não redesenhe, não simplifique e não invente tela.

- **Modelo base:** `docs/plano/telas/PREVIA_APP.html`. Abra e clique em tudo antes de continuar.
- **Árvore a seguir:** `docs/plano/MAPA_DO_PRODUTO.md`. A Parte 1 tem as 217 telas; a Parte 2, os blocos, campos e botões de cada uma; a Parte 3, os requisitos do plano.
- **Lista para conferir:** `docs/plano/telas/LISTA_DE_TELAS.csv`, com 217 endereços.

**O que precisa ser refeito.** As telas de `programa/demo` são resumos desenhados à parte e **não valem como feitas**: caso, debate, júri e as outras viraram listas curtas. Pare o catálogo genérico de telas. A contagem volta a zero, e a lista nova já está sem marcas. O que continua valendo do seu trabalho: a separação dos instaladores, os testes de fronteira e o empacotamento.

**Mudou desde a versão 1:**

- "Conectar minha IA" agora é um caminho completo: ChatGPT, Claude e OpenRouter pela conta, chave de API e IA no computador (`config/ia` e cinco telas `config/ia-...`);
- Papel timbrado e Regras de negociação foram para Configurações (`config/timbrado` e `config/regras`);
- o menu e as Configurações foram separados em grupos;
- **Anexar documentos** (`caso/anexar`): arrastar ou escolher, fila com pausa e retomada, arquivo com senha, repetido e tipo recusado. **Processo grande** (`caso/grande`): sumário por peça e leitor com quase 19 mil páginas;
- a tela inicial ganhou "Por onde começar"; todas têm "Como usar esta tela"; o menu tem "Mostrar só o essencial".

**Para quem é:** qualquer advogado precisa conseguir usar sem ajuda e sem conhecer informática.

## 2. Tela de conexão: vira opção, não porta de entrada

Hoje o programa abre em "Conectar área de trabalho" e obriga a informar um servidor. **O padrão é funcionar só neste computador, sem servidor.** Mas a conexão é útil para escritório grande, então ela fica como opção.

1. Com dois cliques no ícone, o programa abre direto no "Primeiro uso" ou na tela da Sofia, sem pedir endereço.
2. O que ele precisar ligar por dentro liga sozinho, só em `127.0.0.1`, sem perguntar nada.
3. No "Primeiro uso", a pessoa escolhe entre **"Só neste computador"** (já marcado) e **"Servidor do escritório"**.
4. A tela de conexão vai para **Configurações, Servidor do escritório**, com o desenho da prévia. Aproveite o que já existe em `programa/desktop/src/pages/connect.html`.
5. Ela só aceita `https://`, sem usuário nem senha no endereço, e permite voltar para "Só neste computador" sem perder caso.
6. Na demonstração, a tela simula a conexão. **A conexão real continua no portão da Nuvem (servidor próprio, plano §32.1)**, com cópia antes de mover casos, permissão por pessoa e testes de isolamento. Não adiante essa parte.
7. O roxo dessa tela sai. As cores são as da prévia.

## 3. Mudança na ordem

Crie a fatia **AP-19, Telas completas em modo de demonstração**, e comece por ela agora. Antes de começar:

1. termine ou salve em commit, na própria branch, o que estiver aberto pela metade, e envie ao GitHub pela regra do GOAL §8 e §10, com varredura de segredo e dado pessoal antes;
2. anote no CHECKPOINT as branches, os worktrees e o último commit de cada um;
3. crie a branch da AP-19a a partir da mais recente que já tenha as telas feitas, sem apagar nenhuma outra;
4. use uma branch por lote. Dois agentes nunca mexem no mesmo arquivo: menu, rotas, componentes comuns e dados de demonstração são só do orquestrador;
5. ao integrar, confira que nenhum arquivo ou teste anterior sumiu. Se houver conflito, resolva preservando os dois lados. Nunca descarte commit, branch ou arquivo sem a minha confirmação.

- **Autorizo adiantar a AP-19 antes do G-BASE e do G-APP-1.** Nenhum portão fecha por causa dela.
- **A AP-13 muda:** no modo de demonstração, todas as telas aparecem. Fora dele, a regra da AP-13 continua, e função que não está pronta fica como "Em planejamento".
- O modo de demonstração usa só os dados inventados da prévia, mostra no rodapé "Demonstração com dados inventados" e não grava, não envia e não chama IA.
- **São dois instaladores separados, escolhidos na hora de gerar, nunca por botão ou configuração dentro do programa:**

| | Demonstração | Programa real |
|---|---|---|
| Nome do arquivo | `DZ23-Juridico-IA-DEMONSTRACAO-...exe` | `DZ23-Juridico-IA-...exe` |
| Nome no Windows, identificador e pasta de dados | Próprios, com "Demonstração" | Os do produto |
| Dados inventados e simulação das telas | Dentro do pacote | **Não entram no pacote** |
| Como sai | Só para o dono, para ver as telas | Pelos portões do GOAL |

- **Trava obrigatória, feita na AP-19a, antes de qualquer instalador:**
  - as telas ficam separadas da origem dos dados. Dados inventados e provedor de demonstração moram num módulo só, que o programa real **não compila nem empacota**. Não existe variável, rota ou arquivo que ligue a demonstração no programa real;
  - o pacote real é montado por **lista do que pode entrar**. Arquivo fora da lista reprova;
  - o CI abre o instalador real já pronto e confere tudo o que há dentro, inclusive o que veio compactado. Achou algo da demonstração, reprova. Variante não declarada também reprova. Um exemplo plantado prova que a trava pega;
  - essa checagem é obrigatória para qualquer entrega do programa real. A publicação só aceita o nome e o identificador do programa real, com a soma SHA-256 aprovada no CI, e continua sendo ato do dono.
- **Teste da demonstração rodando:** com a rede bloqueada, ela abre e funciona inteira. O teste prova que ela só fala com `127.0.0.1`, não chama IA, telemetria, atualização nem relatório de erro, e não grava fora da própria pasta.
- **Teste do programa real rodando:** função não pronta mostra "Em planejamento", e nenhuma tela abre com dado inventado. Com as duas versões no mesmo PC, instalar, usar, atualizar e desinstalar uma não toca em banco, cache, registro, cópia ou porta da outra.
- **Aviso sempre à vista:** toda tela da demonstração mostra "Demonstração com dados inventados" no rodapé e no título da janela.
- **Os portões continuam valendo por inteiro para o programa real.** A autorização para adiantar a AP-19 vale só para a demonstração.
- O instalador de demonstração fica no meu computador e como artefato temporário do CI, com acesso restrito ao repositório e validade de até 7 dias. Nunca vai para release, página pública ou cliente.
- Quando uma função ficar pronta, a mesma tela troca o dado inventado pelo dado real. **Não faça duas telas para a mesma função.**

## 4. Lotes

São dois passos. O primeiro me mostra o programa logo; o segundo constrói cada tela de verdade.

**Passo 1, agora: AP-19a.** O instalador de demonstração abre **o próprio `PREVIA_APP.html`**, sem redesenhar nada, dentro da janela do programa e sem internet. O arquivo entra no pacote com a mesma soma SHA-256. No lugar do conteúdo de `renderer.js`, use o HTML.

**Passo 2: construir no programa real**, em `programa/frontend`, tela por tela, igual ao HTML.

| Lote | Telas | Pronto quando |
|---|---|---|
| **AP-19a** | O HTML inteiro no instalador de demonstração | Abro com dois cliques, sem endereço de servidor, e vejo as 217 telas |
| **AP-19b** | Janela, menu, cabeçalho, busca, ajuda por tela, tema, Sofia, Casos, Novo caso, Primeiro uso e Conectar minha IA | Navego por elas no programa real, iguais ao HTML |
| **AP-19c** | O caso de Helena Duarte inteiro, Aprovações e Peça pronta | Faço o caminho completo, da leitura à peça pronta |
| **AP-19d** | Tribunal Virtual com 17 sessões e atas, jurados simulados, teste de perguntas e 50 áreas | Faço uma sessão do júri do começo ao fim e abro cada área |
| **AP-19e** | Rotina do escritório, Contratos, Biblioteca, Estúdio, Roteiros e o resto das Configurações | Os botões respondem como no HTML |
| **AP-19f** | Nuvem, Celular, Empresarial, Treinamento, avisos e conferência final | As 217 linhas marcadas, com imagem de cada tela ao lado do HTML |

Ao fim de cada lote, gere o instalador de teste e me diga onde ele está. Não espere o lote seguinte. Lotes sem arquivo em comum podem andar ao mesmo tempo, com até 4 agentes, depois da AP-19b.

## 5. Como fazer

1. **Igual ao HTML:** mesmos nomes, textos, ordem, cores, letras, espaços, botões e respostas.
2. **Parta do código do HTML.** Aproveite dele o CSS, os textos e a estrutura, e divida em componentes de `programa/frontend`. É proibido refazer a tela "de memória" ou a partir da árvore: a árvore serve para conferir, o HTML é que manda. No programa real, o resultado são componentes, sem o arquivo HTML inteiro nem os dados inventados.
3. **Botões:** o que funciona na prévia funciona no programa. O que na prévia só mostra um aviso mostra o mesmo aviso. Botão morto é defeito.
4. **Travas do HTML são obrigatórias:**
   - peça só é aprovada depois de resolver as citações e as mudanças da IA;
   - jurado simulado não vota, não conta voto e não mostra tendência;
   - pergunta que induz é apontada, e pedido para treinar testemunha é recusado;
   - sessão simulada só começa depois da conferência inicial, e a ata só sai depois da conferência automática e da confirmação do advogado;
   - voltar uma fase guarda o caminho anterior;
   - ata sai com a marca de simulação;
   - conta de IA só conecta depois do segundo fator e das duas permissões, identidade e uso do plano; o programa nunca pede a senha da conta nem mostra a chave guardada;
   - nada promete resultado nem chance de ganhar.
5. **O HTML vale por inteiro.** Os selos de origem e a árvore já saíram dele. No programa real, a única troca é o que fala da prévia: o rodapé e os avisos que começam com "No programa" ou "Nesta prévia" dão lugar à função real ou a "Em planejamento".
6. "Primeiro uso" e "Quando algo dá errado" ficam no programa: o primeiro ao instalar, o segundo quando o problema acontece. Na demonstração, os dois também abrem pelo menu.
7. **Conexão real da IA** (fora da demonstração, no portão dela): segue o plano §15.6 e §15.7. Entrar com ChatGPT, Claude ou OpenRouter só aparece no programa real depois da autorização registrada no G3. Chave de API e IA no computador não dependem dela. Exigências:
   - só o fluxo oficial de cada empresa, com PKCE, `state` de uso único e endereço de retorno cadastrado; onde houver token de identidade, conferir emissor, destinatário, `nonce` e validade;
   - pedir só as permissões necessárias e conferir na resposta que o uso do plano foi mesmo liberado;
   - chave e token só no cofre do Windows, nunca em banco, arquivo, log, erro, cópia de segurança ou diagnóstico;
   - "Desconectar" revoga na empresa, quando ela permite, e apaga a credencial local;
   - testes negativos: retorno falsificado, `state` repetido, token vencido, permissão a mais, conta trocada e segredo em log.

   Na demonstração, tudo é simulado e o campo da chave é travado.
8. **Processos gigantes:** as telas de anexo e de leitura já nascem para 20.000 páginas, 20 GB, 500 arquivos e 2 GB por arquivo (plano §12.1). A lista só desenha o que aparece na tela, e abrir a página 18.000 não pode travar. O envio e a leitura reais seguem RQ-16, RQ-17 e RQ-18a, com teste de queda de energia. O limite anunciado é o medido.
9. Tudo em português do Brasil, sem termo de programador.

## 6. Pronto de verdade

Um lote só está pronto com:

- todas as linhas dele marcadas na lista;
- teste automático que abre cada endereço da lista, clica em cada botão e confere que a tela, o aviso ou o estado resultante é o mesmo da prévia, sem erro no console, tela em branco nem sobra de largura;
- comparação de imagem com a prévia em 1440 × 900 e 1024 × 768, nos temas claro e escuro. Título, textos, ordem, colunas e botões são idênticos; diferença acima de 2% dos pixels, precisa de motivo escrito e do meu aceite;
- uso por teclado, zoom de 200% e axe sem violação;
- revisão do Qwen, de um agente de interface e de um de acessibilidade, sem achado crítico ou alto aberto;
- CI verde e instalador de teste gerado.

**Tela de demonstração não conta como função pronta.** Na matriz, ela não vira `CI_VERIFIED` nem `PASS` do requisito. Informe em separado: "telas prontas: X de 217" e "funções prontas: % oficial".

## 7. Arquivos

1. **O HTML fica congelado:** registre a nova soma SHA-256 no CHECKPOINT; a anterior deixa de valer. Versão nova só vinda de mim. HTML, lista, árvore e este adendo já estão na pasta, sem commit. Inclua na primeira fatia.
2. Atualize `docs/plano/telas/README.md`, o GOAL (AP-13, AP-19 e seções 2, 3 e 7), o plano §26 e `docs/f0/F0A04_RASTREABILIDADE_TELAS.md` para apontar para a prévia nova.
3. Depois de corrigir os links, remova os 45 desenhos antigos num commit só deles, depois de uma busca provar que nada mais aponta para eles. O histórico do Git guarda a volta. `npm.cmd run check:plano` precisa continuar verde.
4. A mudança do GOAL e do plano passa pela revisão da seção 9 em paralelo. **Não pare a AP-19 por causa dela.**

## 8. Me avise assim

Ao fim de cada lote, em português simples: onde está o instalador, o que já posso abrir, telas prontas de 217, o que ficou diferente da prévia e por quê, e quando sai o próximo lote. Depois siga sem esperar resposta.

Comece agora pela AP-19a: o HTML inteiro dentro do instalador de demonstração.
