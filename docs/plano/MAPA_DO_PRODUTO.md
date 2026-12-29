# Mapa do produto DZ23 Jurídico.IA

**O modelo base do projeto é o HTML [telas/PREVIA_APP.html](telas/PREVIA_APP.html).** Funções, desenho, disposição, textos, cores, ordem do menu e comportamento dos botões são exatamente os dele. Se este mapa e o HTML discordarem sobre uma tela, vale o HTML. Sobre lei, segurança, sigilo e o que pode ser liberado, vale o Plano Mestre.

- A **Parte 1** é a árvore de todas as telas, na ordem do menu.
- A **Parte 2** diz o que cada tela tem: blocos, tabelas, campos e botões.
- A **Parte 3** liga cada função ao requisito do plano.

A etapa entre colchetes diz quando a função fica **pronta de verdade**. A tela é feita já (AP-19). Tela de demonstração não conta como função pronta.

## Etapas

| Etapa | Quando |
|---|---|
| Lançamento | No primeiro programa, até o G-APP-3 |
| Programas conectados | Logo depois, junto do piloto (G-LOCAL-2) |
| Escritório básico | Chega por atualização (G-ESC-1) |
| Escritório completo | Chega por atualização (G-ESC-2) |
| Tribunal Virtual | Depois da homologação do programa (G-TV) |
| Por área do Direito | Quando a área é validada (G-AREA) |
| Consultivo | Contratos e pareceres (G-CONS) |
| Lançamento público | Fecha durante o piloto, antes de publicar (FECHAMENTO_PILOTO) |
| Depois do piloto | Itens extras, sem data (POS_PILOTO) |
| Nuvem | Servidor do próprio escritório, depois do piloto (G-NUVEM) |
| Celular | Depois da Nuvem (G-MOB) |
| Treinamento | Produto separado, depois do Tribunal Virtual (G-TREINO) |
| Empresarial | Edição separada, depois da Nuvem (G-EMP) |

## Parte 1. Árvore das telas (217 telas)

Cada linha traz o nome, a etapa e o endereço no HTML.

```text
DZ23 JURÍDICO.IA
├─ Início
│  ├─ Sofia  [Lançamento]  · inicio
│  ├─ Sofia  [Lançamento]  · conversa
│  ├─ Casos  [Lançamento]  · casos
│  ├─ Novo caso  [Lançamento]  · novo
│  └─ Busca em todos os casos  [Lançamento]  · busca
├─ Dentro do caso: Autos
│  ├─ Documentos  [Lançamento]  · caso/documentos
│  ├─ Anexar documentos  [Lançamento]  · caso/anexar
│  ├─ Processo grande  [Lançamento]  · caso/grande
│  ├─ Sofia  [Lançamento]  · caso/sofia
│  ├─ Inventário  [Lançamento]  · caso/inventario
│  ├─ Capa do processo  [Escritório básico]  · caso/capa
│  ├─ Áudio, vídeo e conversas  [Escritório completo]  · caso/midia
│  ├─ Cadeia de custódia  [Tribunal Virtual]  · caso/custodia
│  ├─ Memória  [Lançamento]  · caso/memoria
│  └─ Auxiliares da Sofia  [Lançamento]  · caso/auxiliares
├─ Dentro do caso: Análise
│  ├─ Provas  [Lançamento]  · caso/provas
│  ├─ Ângulos  [Lançamento]  · caso/angulos
│  ├─ Contestado ou não  [Escritório básico]  · caso/contestado
│  ├─ Radar de nulidades  [Escritório completo]  · caso/nulidades
│  ├─ Prescrição e decadência  [Escritório básico]  · caso/prescricao
│  ├─ Laudo pericial  [Tribunal Virtual]  · caso/documental
│  └─ Revisão em tabela  [Lançamento]  · caso/tabela
├─ Dentro do caso: Estratégia
│  ├─ Quadro estratégico  [Tribunal Virtual]  · caso/quadro
│  ├─ Debate  [Lançamento]  · caso/debate
│  ├─ Simulação do processo  [Lançamento]  · caso/simulacao
│  └─ Tribunal Virtual  [Tribunal Virtual]  · caso/tribunal
├─ Dentro do caso: Pedidos e peça
│  ├─ Pedidos  [Lançamento]  · caso/pedidos
│  ├─ Peça  [Lançamento]  · caso/peca
│  ├─ Pacote de evidência  [Escritório básico]  · caso/evidencia
│  └─ Documento visual  [Escritório básico]  · caso/visual
├─ Outros casos de exemplo
│  ├─ Carlos Mota contra Banco Exemplo  [Lançamento]  · outro/1
│  ├─ Associação Vila Clara contra Operadora Exemplo  [Lançamento]  · outro/2
│  ├─ Rita Campos contra Viação Exemplo  [Lançamento]  · outro/3
│  ├─ Pedro Alves contra Loja Exemplo  [Lançamento]  · outro/4
│  ├─ Lúcia Nunes contra Móveis Exemplo  [Lançamento]  · outro/5
│  ├─ Ação penal de exemplo, briga em um bar  [Lançamento]  · outro/6
│  ├─ Ana Exemplo contra Fábrica Exemplo  [Lançamento]  · outro/7
│  ├─ José Exemplo contra o órgão previdenciário  [Lançamento]  · outro/8
│  └─ Mercado Exemplo contra o Fisco estadual  [Lançamento]  · outro/9
├─ Tribunal Virtual
│  ├─ Tribunal Virtual  [Tribunal Virtual]  · tribunal
│  └─ Jurados simulados  [Por área do Direito]  · jurados
├─ Tribunal Virtual: as 17 sessões
│  ├─ Juizado Especial Cível  [Tribunal Virtual]  · sessao/tv01
│  ├─ Conciliação  [Tribunal Virtual]  · sessao/tv02
│  ├─ Instrução cível  [Por área do Direito]  · sessao/tv03
│  ├─ Audiência criminal  [Por área do Direito]  · sessao/tv04
│  ├─ Tribunal do Júri  [Por área do Direito]  · sessao/tv05
│  ├─ Processo cível comum  [Por área do Direito]  · sessao/tv06
│  ├─ Audiência trabalhista  [Por área do Direito]  · sessao/tv07
│  ├─ Contencioso tributário  [Por área do Direito]  · sessao/tv08
│  ├─ Previdenciário  [Por área do Direito]  · sessao/tv09
│  ├─ Processo administrativo e disciplinar  [Por área do Direito]  · sessao/tv10
│  ├─ Eleitoral  [Por área do Direito]  · sessao/tv11
│  ├─ Mediação  [Por área do Direito]  · sessao/tv12
│  ├─ Arbitragem  [Por área do Direito]  · sessao/tv13
│  ├─ Sustentação oral  [Tribunal Virtual]  · sessao/tv14
│  ├─ Recursos e instâncias superiores  [Por área do Direito]  · sessao/tv15
│  ├─ Interrogatórios e questionamentos  [Tribunal Virtual]  · sessao/tv16
│  └─ Análise e impugnação de laudo  [Tribunal Virtual]  · sessao/tv17
├─ Tribunal Virtual: as 17 atas simuladas
│  ├─ Ata simulada  [Tribunal Virtual]  · ata/tv01
│  ├─ Ata simulada  [Tribunal Virtual]  · ata/tv02
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv03
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv04
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv05
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv06
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv07
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv08
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv09
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv10
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv11
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv12
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv13
│  ├─ Ata simulada  [Tribunal Virtual]  · ata/tv14
│  ├─ Ata simulada  [Por área do Direito]  · ata/tv15
│  ├─ Ata simulada  [Tribunal Virtual]  · ata/tv16
│  └─ Ata simulada  [Tribunal Virtual]  · ata/tv17
├─ Áreas do Direito: a lista e as 50 áreas
│  ├─ Áreas do Direito  [Lançamento]  · areas
│  ├─ Consumidor  [Lançamento]  · area/1
│  ├─ Juizado Especial Cível  [Lançamento]  · area/2
│  ├─ Trabalhista  [Por área do Direito]  · area/3
│  ├─ Civil  [Por área do Direito]  · area/4
│  ├─ Bancário  [Por área do Direito]  · area/5
│  ├─ Securitário  [Por área do Direito]  · area/6
│  ├─ Previdenciário  [Por área do Direito]  · area/7
│  ├─ Saúde suplementar  [Por área do Direito]  · area/8
│  ├─ Imobiliário  [Por área do Direito]  · area/9
│  ├─ Trânsito  [Por área do Direito]  · area/10
│  ├─ Tributário  [Por área do Direito]  · area/11
│  ├─ Administrativo  [Por área do Direito]  · area/12
│  ├─ Recuperação judicial  [Por área do Direito]  · area/13
│  ├─ Direito Médico  [Por área do Direito]  · area/14
│  ├─ Família  [Por área do Direito]  · area/15
│  ├─ Sucessões  [Por área do Direito]  · area/16
│  ├─ Infância e adolescência  [Por área do Direito]  · area/17
│  ├─ Pessoa com deficiência  [Por área do Direito]  · area/18
│  ├─ Educacional  [Por área do Direito]  · area/19
│  ├─ Digital  [Por área do Direito]  · area/20
│  ├─ Constitucional  [Por área do Direito]  · area/21
│  ├─ Regulatório  [Por área do Direito]  · area/22
│  ├─ Urbanístico  [Por área do Direito]  · area/23
│  ├─ Propriedade intelectual  [Por área do Direito]  · area/24
│  ├─ Agrário  [Por área do Direito]  · area/25
│  ├─ Ambiental  [Por área do Direito]  · area/26
│  ├─ Animal  [Por área do Direito]  · area/27
│  ├─ Penal  [Por área do Direito]  · area/28
│  ├─ Violência doméstica  [Por área do Direito]  · area/29
│  ├─ Eleitoral  [Por área do Direito]  · area/30
│  ├─ Militar  [Por área do Direito]  · area/31
│  ├─ Direitos humanos  [Por área do Direito]  · area/32
│  ├─ Povos indígenas e comunidades tradicionais  [Por área do Direito]  · area/33
│  ├─ Migratório  [Por área do Direito]  · area/34
│  ├─ Concorrencial  [Por área do Direito]  · area/35
│  ├─ Energia  [Por área do Direito]  · area/36
│  ├─ Minerário  [Por área do Direito]  · area/37
│  ├─ Marítimo  [Por área do Direito]  · area/38
│  ├─ Desportivo  [Por área do Direito]  · area/39
│  ├─ Arbitragem  [Por área do Direito]  · area/40
│  ├─ Contratual  [Por área do Direito]  · area/41
│  ├─ Societário e aquisições  [Por área do Direito]  · area/42
│  ├─ Compliance  [Por área do Direito]  · area/43
│  ├─ Terceiro setor  [Por área do Direito]  · area/44
│  ├─ Startups  [Por área do Direito]  · area/45
│  ├─ Notarial  [Por área do Direito]  · area/46
│  ├─ Financeiro público  [Por área do Direito]  · area/47
│  ├─ Internacional  [Por área do Direito]  · area/48
│  ├─ Entretenimento  [Por área do Direito]  · area/49
│  └─ Registro de propriedade intelectual  [Por área do Direito]  · area/50
├─ Contratos e pareceres
│  ├─ Análise de contrato  [Consultivo]  · contratos/analise
│  ├─ Cláusulas  [Consultivo]  · contratos/clausulas
│  ├─ Comparar versões  [Consultivo]  · contratos/versoes
│  ├─ Parecer  [Consultivo]  · contratos/parecer
│  └─ Vigência e obrigações  [Consultivo]  · contratos/vigencia
├─ Ferramentas de trabalho
│  ├─ Revisão em tabela  [Lançamento]  · tabela
│  ├─ Estúdio  [Lançamento]  · estudio
│  ├─ Biblioteca  [Lançamento]  · biblioteca
│  ├─ Roteiros  [Escritório básico]  · roteiros
│  └─ Criar roteiro  [Escritório básico]  · roteironovo
├─ Escritório: aprovações
│  ├─ Aprovações  [Lançamento]  · aprovacoes
│  └─ Peça pronta  [Lançamento]  · pronta
├─ Escritório: rotina
│  ├─ Prazos  [Escritório básico]  · escritorio/prazos
│  ├─ Agenda  [Escritório básico]  · escritorio/agenda
│  ├─ Publicações  [Escritório básico]  · escritorio/publicacoes
│  ├─ Clientes  [Escritório básico]  · escritorio/clientes
│  ├─ Consulta inicial  [Escritório básico]  · escritorio/consulta
│  ├─ Precedentes  [Escritório básico]  · escritorio/precedentes
│  ├─ Cálculos  [Escritório básico]  · escritorio/calculos
│  ├─ Recursos  [Escritório completo]  · escritorio/recursos
│  ├─ Audiência  [Escritório completo]  · escritorio/audiencia
│  ├─ Financeiro  [Escritório básico]  · escritorio/financeiro
│  ├─ Gestão  [Escritório completo]  · escritorio/gestao
│  ├─ Audiências e perícias  [Escritório básico]  · escritorio/pericias
│  ├─ Tarefas e fluxos  [Escritório básico]  · escritorio/tarefas
│  ├─ Procurações  [Escritório básico]  · escritorio/procuracoes
│  ├─ Diligências  [Escritório básico]  · escritorio/diligencias
│  ├─ Documentos  [Escritório básico]  · escritorio/documentos
│  ├─ Equipes  [Escritório básico]  · escritorio/equipes
│  ├─ Atendimento  [Escritório básico]  · escritorio/atendimento
│  ├─ Autorizações  [Escritório básico]  · escritorio/autorizacoes
│  ├─ Conflito de interesses  [Escritório básico]  · escritorio/barreira
│  ├─ Custas  [Escritório completo]  · escritorio/custas
│  ├─ Execução  [Escritório completo]  · escritorio/execucao
│  ├─ Acordos  [Escritório completo]  · escritorio/acordos
│  ├─ Encerramento  [Escritório completo]  · escritorio/encerramento
│  ├─ Sustentação oral  [Escritório completo]  · escritorio/sustentacao
│  ├─ Mudança na lei  [Escritório completo]  · escritorio/impacto
│  ├─ Dados por tribunal  [Escritório completo]  · escritorio/orgaos
│  ├─ Memória de teses  [Escritório completo]  · escritorio/teses
│  ├─ Relatório ao cliente  [Escritório completo]  · escritorio/relatorio
│  └─ Relacionamento  [Escritório completo]  · escritorio/contatos
├─ Configurações: Inteligência artificial
│  ├─ Conectar minha IA  [Lançamento]  · config/ia
│  ├─ Conectar ChatGPT  [Lançamento]  · config/ia-gpt
│  ├─ Conectar Claude  [Lançamento]  · config/ia-claude
│  ├─ Conectar com chave de API  [Lançamento]  · config/ia-api
│  ├─ Conectar OpenRouter  [Lançamento]  · config/ia-openrouter
│  ├─ Usar a IA neste computador  [Lançamento]  · config/ia-local
│  ├─ Modelos e gastos  [Lançamento]  · config/modelos
│  └─ Custo de um processo  [Lançamento público]  · config/custo
├─ Configurações: Escritório
│  ├─ Papel timbrado  [Lançamento]  · config/timbrado
│  ├─ Regras de negociação  [Consultivo]  · config/regras
│  ├─ Pessoas e papéis  [Lançamento]  · config/pessoas
│  ├─ Contas e computadores  [Lançamento]  · config/contas
│  └─ Outro escritório  [Escritório básico]  · config/escritorios
├─ Configurações: Conexões
│  ├─ Integrações  [Lançamento]  · config/integracoes
│  ├─ Programas conectados  [Programas conectados]  · config/conectados
│  ├─ Servidor do escritório  [Nuvem]  · config/servidor
│  └─ Suplemento do Word  [Escritório básico]  · config/word
├─ Configurações: Segurança
│  ├─ Perfil e segurança  [Lançamento]  · config/perfil
│  ├─ Travas de sigilo  [Lançamento]  · config/sigilo
│  ├─ Cópia de segurança  [Lançamento]  · config/copia
│  ├─ Se roubarem o computador  [Lançamento]  · config/roubo
│  └─ Auditoria  [Lançamento]  · config/auditoria
├─ Configurações: Programa
│  ├─ Atualização  [Lançamento]  · config/atualizacao
│  ├─ Meus dados  [Lançamento]  · config/dados
│  ├─ Livre para usar  [Lançamento público]  · config/livre
│  ├─ Ferramentas extras  [Depois do piloto]  · config/ferramentas
│  ├─ Ajuda  [Lançamento público]  · config/ajuda
│  └─ Sobre o programa  [Lançamento público]  · config/sobre
├─ Nuvem
│  ├─ Usar de qualquer lugar  [Nuvem]  · nuvem/acesso
│  ├─ Portal do cliente  [Nuvem]  · nuvem/portal
│  ├─ Entrar com Google, Microsoft ou Apple  [Nuvem]  · nuvem/entrada
│  ├─ Outros assistentes (MCP)  [Nuvem]  · nuvem/mcp
│  └─ IA do escritório  [Nuvem]  · nuvem/cota
├─ Celular
│  └─ Aplicativo de celular  [Celular]  · celular
├─ Empresarial
│  ├─ Carteira e massa  [Empresarial]  · empresa/carteira
│  ├─ Contratos e alçada  [Empresarial]  · empresa/contratos
│  ├─ Provisões  [Empresarial]  · empresa/provisoes
│  ├─ Riscos e auditorias  [Empresarial]  · empresa/riscos
│  ├─ Escritórios terceirizados  [Empresarial]  · empresa/terceirizados
│  ├─ Indicadores  [Empresarial]  · empresa/indicadores
│  └─ Aprovações e alçadas  [Empresarial]  · empresa/alcadas
├─ Treinamento
│  ├─ Trilhas  [Treinamento]  · treino/trilhas
│  ├─ Exercício  [Treinamento]  · treino/exercicio
│  ├─ Avaliação  [Treinamento]  · treino/avaliacao
│  ├─ Ética e armadilhas  [Treinamento]  · treino/etica
│  └─ Casos inventados  [Treinamento]  · treino/casos
└─ Primeiro uso e avisos
   ├─ Primeiro uso  [Lançamento]  · ativar
   ├─ Preparar o programa  [Lançamento]  · comeco
   └─ Quando algo dá errado  [Lançamento]  · avisos
```

Em todas as telas: menu à esquerda, com a opção “Mostrar só o essencial”; cabeçalho com “Como usar esta tela” e “Buscar” (Ctrl K); tema claro e escuro.

## Parte 2. O que cada tela tem

Lista tirada do próprio HTML, no estado de abertura. Os passos seguintes aparecem ao clicar.

### Sofia · `inicio`

- Título: Olá, Marina
- Blocos: Por onde começar
- Campos: Mensagem para a Sofia
- Botões e linhas clicáveis: Anexar documentos → `caso/anexar`; Automático → muda a tela; Enviar → envia o formulário; Abrir caso novo → `novo`; Montar pedidos → `caso/pedidos`; Escrever a peça → `caso/peca`; Conferir citações → `caso/peca`; Debater uma tese → `caso/debate`; Comparar documentos → `tabela`; Conectar → `config/ia`; Anexar → `caso/anexar`; Ver exemplo → `caso/provas`; Ver exemplo → `caso/peca`; Ver → `aprovacoes`

### Sofia · `conversa`

- Campos: Mensagem para a Sofia
- Botões e linhas clicáveis: fls. 41 → abre a página dos autos; Anexar documentos → `caso/anexar`; Automático → muda a tela; Enviar → envia o formulário

### Casos · `casos`

- Título: Casos
- Tabelas: Caso / Área / Próximo passo / Prazo / Páginas lidas
- Botões e linhas clicáveis: Novo caso → `novo`; Todos → muda a tela; Meus → muda a tela; Com prazo → muda a tela; Lendo os autos → muda a tela; Helena Duarte contra Loja Norte Eletro Consumidor Escolher os pedidos 2 dias 412 de 412 → `caso/documentos`; Helena Duarte contra Loja Norte Eletro → `caso/documentos`; Carlos Mota contra Banco Exemplo Bancário Um arquivo não abriu 9 dias 1.204 de 1.236 → `outro/1`; Carlos Mota contra Banco Exemplo → `outro/1`; Associação Vila Clara contra Operadora Exemplo Saúde suplementar Lendo os autos Sem prazo 6.310 de 18.930 → `outro/2`; Associação Vila Clara contra Operadora Exemplo → `outro/2`; Rita Campos contra Viação Exemplo Consumidor Confirmar o prazo 6 dias 96 de 96 → `outro/3`; Rita Campos contra Viação Exemplo → `outro/3`; Pedro Alves contra Loja Exemplo Consumidor Recurso inominado 2 dias 188 de 188 → `outro/4`; Pedro Alves contra Loja Exemplo → `outro/4`; Lúcia Nunes contra Móveis Exemplo Consumidor Preparar a audiência 24/03 142 de 142 → `outro/5`; Lúcia Nunes contra Móveis Exemplo → `outro/5`; Ação penal de exemplo, briga em um bar Penal Preparar o júri 14 dias 2.480 de 2.480 → `outro/6`; Ação penal de exemplo, briga em um bar → `outro/6`; Ana Exemplo contra Fábrica Exemplo Trabalhista Audiência 18/03 530 de 530 → `outro/7`; Ana Exemplo contra Fábrica Exemplo → `outro/7`; José Exemplo contra o órgão previdenciário Previdenciário Enviar quesitos 5 dias 812 de 812 → `outro/8`; José Exemplo contra o órgão previdenciário → `outro/8`; Mercado Exemplo contra o Fisco estadual Tributário Achar comprovante 12 dias 1.940 de 1.940 → `outro/9`; Mercado Exemplo contra o Fisco estadual → `outro/9`

### Novo caso · `novo`

- Título: Novo caso
- Blocos: Autos
- Campos: Cliente; Parte contrária; Área Consumidor Juizado Especial Cível Trabalhista Civil Bancário Securitário Previdenciário Saúde suplementar Imobiliário Trânsito Tributário Administrativo Recuperação judicial Direito Médico Família Sucessões Infância e adolescência Pessoa com deficiência Educacional Digital Constitucional Regulatório Urbanístico Propriedade intelectual Agrário Ambiental Animal Penal Violência doméstica Eleitoral Militar Direitos humanos Povos indígenas e comunidades tradicionais Migratório Concorrencial Energia Minerário Marítimo Desportivo Arbitragem Contratual Societário e aquisições Compliance Terceiro setor Startups Notarial Financeiro público Internacional Entretenimento Registro de propriedade intelectual; O que aconteceu
- Botões e linhas clicáveis: Anexar documentos → `caso/anexar`; Trazer do Google Drive → muda a tela; Criar o caso → `caso/inventario`

### Busca em todos os casos · `busca`

- Título: Busca em todos os casos
- Campos: O que procurar
- Botões e linhas clicáveis: fls. 29 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 124 → abre a página dos autos

### Documentos · `caso/documentos`

- Título: Helena Duarte contra Loja Norte Eletro
- Blocos: Peças dos autos; Ficha do caso
- Tabelas: Peça / Começa em / Páginas
- Botões e linhas clicáveis: Anexar documentos → `caso/anexar`; Perguntar à Sofia → `caso/sofia`; fls. 1 → abre a página dos autos; fls. 12 → abre a página dos autos; fls. 124 → abre a página dos autos; fls. 391 → abre a página dos autos; fls. 23 → abre a página dos autos; fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos

### Anexar documentos · `caso/anexar`

- Título: Anexar documentos
- Blocos: Fila de leitura; Enquanto lê, você já trabalha; Limites
- Campos: Arraste os arquivos para cá ou clique para escolher PDF, PDF digitalizado, foto (JPEG, PNG, TIFF) ou ZIP com os autos
- Botões e linhas clicáveis: Trazer do Google Drive → muda a tela; Áudio, vídeo e conversas → `caso/midia`; Pausar → muda a tela; Tirar → muda a tela; Informar senha → muda a tela; Abrir → `caso/grande`; Ver → `caso/inventario`

### Processo grande · `caso/grande`

- Título: Processo grande
- Blocos: Sumário dos autos; Como a IA analisa um processo deste tamanho
- Campos: Ir para a página
- Botões e linhas clicáveis: Abrir → envia o formulário; Anterior → muda a tela; Próxima → muda a tela; Abrir → muda a tela; Ver estimativa → `config/custo`

### Sofia · `caso/sofia`

- Campos: Mensagem para a Sofia
- Botões e linhas clicáveis: fls. 124 → abre a página dos autos; fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos; Levar ao debate → `caso/debate`; Montar os pedidos → `caso/pedidos`; Anexar documentos → `caso/anexar`; Automático → muda a tela; Enviar → envia o formulário

### Inventário · `caso/inventario`

- Título: Inventário
- Blocos: 6 de 6; 412 de 412; 3
- Tabelas: Situação / O que encontramos / Origem
- Botões e linhas clicáveis: fls. 103 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 124 → abre a página dos autos; fls. 23 → abre a página dos autos

### Capa do processo · `caso/capa`

- Título: Capa do processo
- Blocos: Processo; Partes; Instâncias e apensos; Andamentos
- Tabelas: O quê / Número / Situação
- Botões e linhas clicáveis: Mudar para instrução → muda a tela

### Áudio, vídeo e conversas · `caso/midia`

- Título: Áudio, vídeo e conversas
- Blocos: Ligação para a central, 4 min 12 s; Arquivos
- Botões e linhas clicáveis: Ver a cadeia de custódia → `caso/custodia`

### Cadeia de custódia · `caso/custodia`

- Título: Cadeia de custódia
- Tabelas: Quando / Prova / O que aconteceu / Quem / Arquivo intacto?

### Memória · `caso/memoria`

- Título: Memória do caso
- Botões e linhas clicáveis: Apagar → muda a tela

### Auxiliares da Sofia · `caso/auxiliares`

- Título: Auxiliares da Sofia
- Botões e linhas clicáveis: Parar → muda a tela

### Provas · `caso/provas`

- Título: Matriz de provas
- Tabelas: O que se afirma / Quem afirma / Páginas / Situação / Por quê
- Botões e linhas clicáveis: fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 29 → abre a página dos autos; fls. 57 → abre a página dos autos; fls. 124 → abre a página dos autos; fls. 103 → abre a página dos autos

### Ângulos · `caso/angulos`

- Título: Ângulos do caso
- Blocos: O que a cliente quer; Acusação ou Ministério Público (simulado)
- Tabelas: Ponto / Advogado da cliente / Advogado da loja / Visão do juiz (simulada) / Auditor técnico
- Botões e linhas clicáveis: Levar ao debate → `caso/debate`; fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 124 → abre a página dos autos; fls. 29 → abre a página dos autos; fls. 12 → abre a página dos autos; Ver em uma audiência criminal → `sessao/tv04`

### Contestado ou não · `caso/contestado`

- Título: O que foi e o que não foi contestado
- Tabelas: Afirmação da autora / Resposta da loja / Resultado
- Botões e linhas clicáveis: fls. 23 → abre a página dos autos; fls. 38 → abre a página dos autos; fls. 124 → abre a página dos autos; fls. 57 → abre a página dos autos

### Radar de nulidades · `caso/nulidades`

- Título: Radar de nulidades
- Tabelas: Ponto / Por que olhar / Página / Decisão
- Botões e linhas clicáveis: fls. 391 → abre a página dos autos; Investigar → muda a tela; fls. 103 → abre a página dos autos; Descartar → muda a tela

### Prescrição e decadência · `caso/prescricao`

- Título: Prescrição e decadência
- Tabelas: Pedido / Começa em / Prazo / O que interfere / Situação
- Botões e linhas clicáveis: fls. 29 → abre a página dos autos; Confirmar → muda a tela

### Laudo pericial · `caso/documental`

- Título: Análise e impugnação de laudo
- Blocos: O que o programa procura
- Botões e linhas clicáveis: Abrir a análise de laudo → `sessao/tv17`

### Revisão em tabela · `caso/tabela`

- Título: Revisão em tabela
- Tabelas: Documento / Data / O que prova / Assinado? / Risco
- Botões e linhas clicáveis: fls. 23 → abre a página dos autos; fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 103 → abre a página dos autos

### Quadro estratégico · `caso/quadro`

- Título: Quadro estratégico
- Blocos: Teses e argumentos; Contradições; Fragilidades dos documentos; Questões processuais; Nulidades a investigar; Objeções; Requisitos não atendidos; Provas a favor; Provas contra; Perguntas para a audiência; Alternativas de argumentação; Lacunas da pesquisa; Decisões do advogado
- Botões e linhas clicáveis: fls. 41 → abre a página dos autos; fls. 124 → abre a página dos autos; fls. 103 → abre a página dos autos; fls. 57 → abre a página dos autos; fls. 391 → abre a página dos autos; fls. 38 → abre a página dos autos; Testar → `sessao/tv16`; Decidir: não pedir → muda a tela

### Debate · `caso/debate`

- Título: O caso precisa de perícia?
- Blocos: Controle
- Campos: Entrar no debate
- Botões e linhas clicáveis: fls. 41 → abre a página dos autos; fls. 124 → abre a página dos autos; Enviar → envia o formulário; Próxima fala → muda a tela; Pausar → muda a tela; Ver a sessão simulada → `caso/tribunal`

### Simulação do processo · `caso/simulacao`

- Título: Simulação do processo
- Tabelas: Etapa / O que cada lado faria / O que falta para a cliente
- Botões e linhas clicáveis: fls. 124 → abre a página dos autos; Abrir a sessão completa → `sessao/tv01`

### Tribunal Virtual · `caso/tribunal`

- Título: Juizado Especial Cível
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Pedidos · `caso/pedidos`

- Título: Pedidos possíveis neste caso
- Blocos: Devolver o valor pago pelo refrigerador; Devolver em dobro a parcela cobrada; Indenização por dano moral; Indenização pelos alimentos perdidos; Resumo
- Botões e linhas clicáveis: Escolhido → muda a tela; fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 29 → abre a página dos autos; fls. 103 → abre a página dos autos; fls. 12 → abre a página dos autos; Escolher → muda a tela; fls. 57 → abre a página dos autos; Escrever a peça → `caso/peca`

### Peça · `caso/peca`

- Título: Réplica
- Blocos: RÉPLICA; Mudanças da IA; Citações
- Botões e linhas clicáveis: Aprovar a peça → muda a tela; fls. 23 → abre a página dos autos; fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 124 → abre a página dos autos; Aceitar → muda a tela; Recusar → muda a tela; Remover → muda a tela; Liberar → muda a tela

### Pacote de evidência · `caso/evidencia`

- Título: Pacote de evidência
- Blocos: Versões da réplica
- Tabelas: Frase da peça / Página / Conferida por
- Botões e linhas clicáveis: fls. 41 → abre a página dos autos; fls. 124 → abre a página dos autos; fls. 23 → abre a página dos autos; Gerar o pacote → aviso “No programa, sai um arquivo que qualquer pessoa pode conferir.”

### Documento visual · `caso/visual`

- Título: Documento visual
- Blocos: Em linguagem simples
- Botões e linhas clicáveis: fls. 23 → abre a página dos autos; fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 391 → abre a página dos autos; Gerar PDF acessível → aviso “No programa, sai em PDF que leitores de tela conseguem ler.”; Usar o timbre do escritório → `config/timbrado`

### Carlos Mota contra Banco Exemplo · `outro/1`

- Título: Carlos Mota contra Banco Exemplo
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv06`; Ver a área → `area/5`; Abrir o caso de Helena → `caso/documentos`

### Associação Vila Clara contra Operadora Exemplo · `outro/2`

- Título: Associação Vila Clara contra Operadora Exemplo
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv17`; Ver a área → `area/8`; Abrir o caso de Helena → `caso/documentos`

### Rita Campos contra Viação Exemplo · `outro/3`

- Título: Rita Campos contra Viação Exemplo
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv02`; Ver a área → `area/1`; Abrir o caso de Helena → `caso/documentos`

### Pedro Alves contra Loja Exemplo · `outro/4`

- Título: Pedro Alves contra Loja Exemplo
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv14`; Ver a área → `area/1`; Ver o recurso → `escritorio/recursos`; Abrir o caso de Helena → `caso/documentos`

### Lúcia Nunes contra Móveis Exemplo · `outro/5`

- Título: Lúcia Nunes contra Móveis Exemplo
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv01`; Ver a área → `area/1`; Abrir o caso de Helena → `caso/documentos`

### Ação penal de exemplo, briga em um bar · `outro/6`

- Título: Ação penal de exemplo, briga em um bar
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv05`; Ver a área → `area/28`; Abrir o caso de Helena → `caso/documentos`

### Ana Exemplo contra Fábrica Exemplo · `outro/7`

- Título: Ana Exemplo contra Fábrica Exemplo
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv07`; Ver a área → `area/3`; Abrir o caso de Helena → `caso/documentos`

### José Exemplo contra o órgão previdenciário · `outro/8`

- Título: José Exemplo contra o órgão previdenciário
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv09`; Ver a área → `area/7`; Abrir o caso de Helena → `caso/documentos`

### Mercado Exemplo contra o Fisco estadual · `outro/9`

- Título: Mercado Exemplo contra o Fisco estadual
- Blocos: Documentos; Próximo passo
- Tabelas: Documento / Situação
- Botões e linhas clicáveis: Abrir a sessão simulada → `sessao/tv08`; Ver a área → `area/11`; Abrir o caso de Helena → `caso/documentos`

### Tribunal Virtual · `tribunal`

- Título: DZ23 Tribunal Virtual
- Blocos: Tribunal do Júri completo; Jurados simulados; Interrogatório e inquirição; Corte simulada completa; Todas as sessões
- Tabelas: Sessão / Fases / Chega com
- Botões e linhas clicáveis: Abrir a sessão → `sessao/tv05`; Ver os jurados → `jurados`; Abrir a sessão → `sessao/tv16`; Abrir a sessão → `sessao/tv01`; Juizado Especial Cível 5 fases Piloto → `sessao/tv01`; Juizado Especial Cível → `sessao/tv01`; Conciliação 5 fases Todas as áreas → `sessao/tv02`; Conciliação → `sessao/tv02`; Instrução cível 5 fases 1ª onda → `sessao/tv03`; Instrução cível → `sessao/tv03`; Audiência criminal 7 fases 5ª onda → `sessao/tv04`; Audiência criminal → `sessao/tv04`; Tribunal do Júri 7 fases 5ª onda → `sessao/tv05`; Tribunal do Júri → `sessao/tv05`; Processo cível comum 8 fases 1ª onda → `sessao/tv06`; Processo cível comum → `sessao/tv06`; Audiência trabalhista 7 fases 1ª onda → `sessao/tv07`; Audiência trabalhista → `sessao/tv07`; Contencioso tributário 6 fases 3ª onda → `sessao/tv08`; Contencioso tributário → `sessao/tv08`; Previdenciário 7 fases 2ª onda → `sessao/tv09`; Previdenciário → `sessao/tv09`; Processo administrativo e disciplinar 6 fases 3ª onda → `sessao/tv10`; Processo administrativo e disciplinar → `sessao/tv10`; Eleitoral 6 fases 5ª onda → `sessao/tv11`; Eleitoral → `sessao/tv11`; Mediação 5 fases 5ª onda → `sessao/tv12`; Mediação → `sessao/tv12`; Arbitragem 6 fases 5ª onda → `sessao/tv13`; Arbitragem → `sessao/tv13`; Sustentação oral 5 fases Todas as áreas → `sessao/tv14`; Sustentação oral → `sessao/tv14`; Recursos e instâncias superiores 6 fases Todas as áreas → `sessao/tv15`; Recursos e instâncias superiores → `sessao/tv15`; Interrogatórios e questionamentos 5 fases Todas as áreas → `sessao/tv16`; Interrogatórios e questionamentos → `sessao/tv16`; Análise e impugnação de laudo 6 fases Todas as áreas → `sessao/tv17`; Análise e impugnação de laudo → `sessao/tv17`

### Jurados simulados · `jurados`

- Título: Jurados simulados
- Blocos: Conselho de jurados simulado
- Botões e linhas clicáveis: Anotar para explicar → muda a tela; Abrir o Tribunal do Júri → `sessao/tv05`

### Juizado Especial Cível · `sessao/tv01`

- Título: Juizado Especial Cível
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Conciliação · `sessao/tv02`

- Título: Conciliação
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Instrução cível · `sessao/tv03`

- Título: Instrução cível
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Audiência criminal · `sessao/tv04`

- Título: Audiência criminal
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Tribunal do Júri · `sessao/tv05`

- Título: Tribunal do Júri
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Processo cível comum · `sessao/tv06`

- Título: Processo cível comum
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Audiência trabalhista · `sessao/tv07`

- Título: Audiência trabalhista
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Contencioso tributário · `sessao/tv08`

- Título: Contencioso tributário
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Previdenciário · `sessao/tv09`

- Título: Previdenciário
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Processo administrativo e disciplinar · `sessao/tv10`

- Título: Processo administrativo e disciplinar
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Eleitoral · `sessao/tv11`

- Título: Eleitoral
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Mediação · `sessao/tv12`

- Título: Mediação
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Arbitragem · `sessao/tv13`

- Título: Arbitragem
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Sustentação oral · `sessao/tv14`

- Título: Sustentação oral
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Recursos e instâncias superiores · `sessao/tv15`

- Título: Recursos e instâncias superiores
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Interrogatórios e questionamentos · `sessao/tv16`

- Título: Interrogatórios e questionamentos
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Análise e impugnação de laudo · `sessao/tv17`

- Título: Análise e impugnação de laudo
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Ata simulada · `ata/tv01`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv01`

### Ata simulada · `ata/tv02`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv02`

### Ata simulada · `ata/tv03`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv03`

### Ata simulada · `ata/tv04`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv04`

### Ata simulada · `ata/tv05`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv05`

### Ata simulada · `ata/tv06`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv06`

### Ata simulada · `ata/tv07`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv07`

### Ata simulada · `ata/tv08`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv08`

### Ata simulada · `ata/tv09`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv09`

### Ata simulada · `ata/tv10`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv10`

### Ata simulada · `ata/tv11`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv11`

### Ata simulada · `ata/tv12`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv12`

### Ata simulada · `ata/tv13`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv13`

### Ata simulada · `ata/tv14`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv14`

### Ata simulada · `ata/tv15`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv15`

### Ata simulada · `ata/tv16`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv16`

### Ata simulada · `ata/tv17`

- Título: A sessão ainda não terminou
- Botões e linhas clicáveis: Voltar à sessão → `sessao/tv17`

### Áreas do Direito · `areas`

- Título: Áreas do Direito
- Blocos: Piloto; 1ª onda; 2ª onda; 3ª onda; 4ª onda; 5ª onda; 6ª onda; Os cinco estados de cada área
- Botões e linhas clicáveis: Consumidor → `area/1`; Juizado Especial Cível → `area/2`; Trabalhista → `area/3`; Civil → `area/4`; Bancário → `area/5`; Securitário → `area/6`; Previdenciário → `area/7`; Saúde suplementar → `area/8`; Imobiliário → `area/9`; Trânsito → `area/10`; Tributário → `area/11`; Administrativo → `area/12`; Recuperação judicial → `area/13`; Direito Médico → `area/14`; Família → `area/15`; Sucessões → `area/16`; Infância e adolescência → `area/17`; Pessoa com deficiência → `area/18`; Educacional → `area/19`; Digital → `area/20`; Constitucional → `area/21`; Regulatório → `area/22`; Urbanístico → `area/23`; Propriedade intelectual → `area/24`; Agrário → `area/25`; Ambiental → `area/26`; Animal → `area/27`; Penal → `area/28`; Violência doméstica → `area/29`; Eleitoral → `area/30`; Militar → `area/31`; Direitos humanos → `area/32`; Povos indígenas e comunidades tradicionais → `area/33`; Migratório → `area/34`; Concorrencial → `area/35`; Energia → `area/36`; Minerário → `area/37`; Marítimo → `area/38`; Desportivo → `area/39`; Arbitragem → `area/40`; Contratual → `area/41`; Societário e aquisições → `area/42`; Compliance → `area/43`; Terceiro setor → `area/44`; Startups → `area/45`; Notarial → `area/46`; Financeiro público → `area/47`; Internacional → `area/48`; Entretenimento → `area/49`; Registro de propriedade intelectual → `area/50`

### Consumidor · `area/1`

- Título: Consumidor
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Juizado Especial Cível → `sessao/tv01`; Conciliação → `sessao/tv02`; Análise e impugnação de laudo → `sessao/tv17`

### Juizado Especial Cível · `area/2`

- Título: Juizado Especial Cível
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Juizado Especial Cível → `sessao/tv01`; Conciliação → `sessao/tv02`; Análise e impugnação de laudo → `sessao/tv17`

### Trabalhista · `area/3`

- Título: Trabalhista
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Audiência trabalhista → `sessao/tv07`; Conciliação → `sessao/tv02`

### Civil · `area/4`

- Título: Civil
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Bancário · `area/5`

- Título: Bancário
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Securitário · `area/6`

- Título: Securitário
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Previdenciário · `area/7`

- Título: Previdenciário
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Previdenciário → `sessao/tv09`; Análise e impugnação de laudo → `sessao/tv17`

### Saúde suplementar · `area/8`

- Título: Saúde suplementar
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Imobiliário · `area/9`

- Título: Imobiliário
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Trânsito · `area/10`

- Título: Trânsito
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Tributário · `area/11`

- Título: Tributário
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Contencioso tributário → `sessao/tv08`

### Administrativo · `area/12`

- Título: Administrativo
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo administrativo e disciplinar → `sessao/tv10`

### Recuperação judicial · `area/13`

- Título: Recuperação judicial
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Direito Médico · `area/14`

- Título: Direito Médico
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Família · `area/15`

- Título: Família
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Mediação → `sessao/tv12`; Conciliação → `sessao/tv02`

### Sucessões · `area/16`

- Título: Sucessões
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Mediação → `sessao/tv12`; Conciliação → `sessao/tv02`

### Infância e adolescência · `area/17`

- Título: Infância e adolescência
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Pessoa com deficiência · `area/18`

- Título: Pessoa com deficiência
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Educacional · `area/19`

- Título: Educacional
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Digital · `area/20`

- Título: Digital
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Constitucional · `area/21`

- Título: Constitucional
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Recursos e instâncias superiores → `sessao/tv15`; Sustentação oral → `sessao/tv14`

### Regulatório · `area/22`

- Título: Regulatório
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Urbanístico · `area/23`

- Título: Urbanístico
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Propriedade intelectual · `area/24`

- Título: Propriedade intelectual
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Agrário · `area/25`

- Título: Agrário
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Ambiental · `area/26`

- Título: Ambiental
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Animal · `area/27`

- Título: Animal
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Penal · `area/28`

- Título: Penal
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Audiência criminal → `sessao/tv04`; Tribunal do Júri → `sessao/tv05`; Interrogatórios e questionamentos → `sessao/tv16`

### Violência doméstica · `area/29`

- Título: Violência doméstica
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Audiência criminal → `sessao/tv04`; Interrogatórios e questionamentos → `sessao/tv16`

### Eleitoral · `area/30`

- Título: Eleitoral
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Eleitoral → `sessao/tv11`

### Militar · `area/31`

- Título: Militar
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo administrativo e disciplinar → `sessao/tv10`; Audiência criminal → `sessao/tv04`

### Direitos humanos · `area/32`

- Título: Direitos humanos
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Povos indígenas e comunidades tradicionais · `area/33`

- Título: Povos indígenas e comunidades tradicionais
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Migratório · `area/34`

- Título: Migratório
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Concorrencial · `area/35`

- Título: Concorrencial
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Energia · `area/36`

- Título: Energia
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Minerário · `area/37`

- Título: Minerário
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Marítimo · `area/38`

- Título: Marítimo
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Desportivo · `area/39`

- Título: Desportivo
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Arbitragem → `sessao/tv13`; Audiência trabalhista → `sessao/tv07`

### Arbitragem · `area/40`

- Título: Arbitragem
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Arbitragem → `sessao/tv13`; Mediação → `sessao/tv12`

### Contratual · `area/41`

- Título: Contratual
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Mediação → `sessao/tv12`; Arbitragem → `sessao/tv13`

### Societário e aquisições · `area/42`

- Título: Societário e aquisições
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Compliance · `area/43`

- Título: Compliance
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo administrativo e disciplinar → `sessao/tv10`

### Terceiro setor · `area/44`

- Título: Terceiro setor
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Startups · `area/45`

- Título: Startups
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Notarial · `area/46`

- Título: Notarial
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Financeiro público · `area/47`

- Título: Financeiro público
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Internacional · `area/48`

- Título: Internacional
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Entretenimento · `area/49`

- Título: Entretenimento
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Registro de propriedade intelectual · `area/50`

- Título: Registro de propriedade intelectual
- Blocos: Trabalho; Peças e regras; Provas e cuidados; Sessões do Tribunal Virtual para esta área
- Botões e linhas clicáveis: Abrir caso nesta área → muda a tela; Ver todas as áreas → `areas`; Processo cível comum → `sessao/tv06`; Instrução cível → `sessao/tv03`; Conciliação → `sessao/tv02`

### Análise de contrato · `contratos/analise`

- Título: Análise de contrato
- Tabelas: Cláusula / O que diz / Regra do escritório / Situação
- Botões e linhas clicáveis: Comparar versões → `contratos/versoes`; Ver as regras → `config/regras`

### Cláusulas · `contratos/clausulas`

- Título: Biblioteca de cláusulas
- Tabelas: Cláusula / Versão / Aprovada por

### Comparar versões · `contratos/versoes`

- Título: Comparar versões
- Tabelas: Trecho / Antes / Agora / O que muda

### Parecer · `contratos/parecer`

- Título: Parecer
- Blocos: PARECER
- Botões e linhas clicáveis: Confirmar a premissa → muda a tela

### Vigência e obrigações · `contratos/vigencia`

- Título: Vigência, renovação e obrigações
- Tabelas: Contrato / Compromisso / Data / Situação
- Botões e linhas clicáveis: Confirmar → muda a tela

### Revisão em tabela · `tabela`

- Título: Revisão em tabela
- Tabelas: Documento / Data / O que prova / Assinado? / Risco
- Botões e linhas clicáveis: Nova pergunta → muda a tela; fls. 23 → abre a página dos autos; fls. 38 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 103 → abre a página dos autos

### Estúdio · `estudio`

- Título: Estúdio
- Blocos: Réplica de Helena Duarte; Cálculo da devolução; Resumo para a cliente
- Botões e linhas clicáveis: Abrir → `caso/peca`; Abrir → `escritorio/calculos`; Abrir → `caso/visual`

### Biblioteca · `biblioteca`

- Título: Biblioteca
- Tabelas: Nome / Tipo / Usado em / Mudou
- Botões e linhas clicáveis: Réplica, produto com defeito Modelo em Word 12 casos 08/03 → `estudio`; Réplica, produto com defeito → `estudio`; Petição inicial, cobrança indevida Modelo em Word 9 casos 02/03 → `estudio`; Petição inicial, cobrança indevida → `estudio`; Contrato de honorários Modelo em Word 21 casos 14/02 → `estudio`; Contrato de honorários → `estudio`; Tabela de custas do escritório Planilha 4 casos 10/01 → `estudio`; Tabela de custas do escritório → `estudio`

### Roteiros · `roteiros`

- Título: Roteiros
- Blocos: Resumo dos autos; Réplica; Conferir citações; Preparar audiência; Relatório para o cliente; Análise de contrato
- Botões e linhas clicáveis: Criar roteiro → `roteironovo`; Usar → muda a tela

### Criar roteiro · `roteironovo`

- Título: Criar roteiro
- Campos: Nome; Passos
- Botões e linhas clicáveis: Salvar roteiro → envia o formulário

### Aprovações · `aprovacoes`

- Título: Aprovações
- Tabelas: Peça / Preparada por / Prazo / Citações
- Botões e linhas clicáveis: Réplica de Helena Duarte contra Loja Norte Eletro Marina Reis 2 dias Presas → `caso/peca`; Réplica de Helena Duarte contra Loja Norte Eletro → `caso/peca`; Recurso inominado de Pedro Alves Rafael Lima 2 dias Confirmadas → `outro/4`; Recurso inominado de Pedro Alves → `outro/4`

### Peça pronta · `pronta`

- Título: Peça ainda não aprovada
- Botões e linhas clicáveis: Abrir a peça → `caso/peca`

### Prazos · `escritorio/prazos`

- Título: Prazos
- Tabelas: Prazo / O que fazer / Caso / Situação
- Botões e linhas clicáveis: Confirmar → muda a tela

### Agenda · `escritorio/agenda`

- Título: Agenda
- Tabelas: Dia / Hora / Compromisso
- Botões e linhas clicáveis: 24/03 10h Audiência de Lúcia Nunes → `escritorio/audiencia`; 24/03 → `escritorio/audiencia`

### Publicações · `escritorio/publicacoes`

- Título: Publicações e andamentos
- Tabelas: Data / Caso / O que saiu / Próximo passo
- Botões e linhas clicáveis: Conferir prazo → `escritorio/prazos`; Ver agenda → `escritorio/agenda`

### Clientes · `escritorio/clientes`

- Título: Clientes
- Tabelas: Cliente / Casos / Conflito de interesses
- Botões e linhas clicáveis: Nova consulta → `escritorio/consulta`

### Consulta inicial · `escritorio/consulta`

- Título: Consulta inicial
- Blocos: Perguntas que faltam
- Campos: O que aconteceu
- Botões e linhas clicáveis: Transformar em caso → `novo`

### Precedentes · `escritorio/precedentes`

- Título: Precedentes e teses

### Cálculos · `escritorio/calculos`

- Título: Correção e juros
- Blocos: Memória de cálculo
- Campos: Valor; Data do pagamento; Índice Escolha o índice IPCA INPC

### Recursos · `escritorio/recursos`

- Título: Recurso de Pedro Alves
- Botões e linhas clicáveis: Calcular → `escritorio/calculos`

### Audiência · `escritorio/audiencia`

- Título: Audiência de Lúcia Nunes

### Financeiro · `escritorio/financeiro`

- Título: Financeiro
- Blocos: R$ 2.400,00; R$ 1.350,00; R$ 255,00; Prestação de contas
- Tabelas: Cliente / Combinado / Vence / Valor / Situação
- Botões e linhas clicáveis: Registrar recebimento → muda a tela; Gerar → aviso “No programa, sai com o timbre do escritório.”

### Gestão · `escritorio/gestao`

- Título: Gestão
- Tabelas: Pedido / Encerrados / Aceitos

### Audiências e perícias · `escritorio/pericias`

- Título: Audiências e perícias
- Tabelas: Data / O quê / Caso / O que falta
- Botões e linhas clicáveis: Abrir o modo audiência → `escritorio/audiencia`

### Tarefas e fluxos · `escritorio/tarefas`

- Título: Tarefas e fluxos
- Blocos: Fluxo: caso novo
- Tabelas: Tarefa / Responsável / Prazo / Situação
- Botões e linhas clicáveis: Concluir → muda a tela

### Procurações · `escritorio/procuracoes`

- Título: Procurações e poderes
- Tabelas: Cliente / Poderes / Vale até / Situação
- Botões e linhas clicáveis: Fazer procuração com timbre → `config/timbrado`

### Diligências · `escritorio/diligencias`

- Título: Diligências e correspondentes
- Blocos: Consultar em fonte oficial
- Tabelas: Pedido / Quem / Prazo / Custo / Comprovante
- Botões e linhas clicáveis: Conferir → muda a tela; Número do processo → aviso “No programa, a consulta usa só fontes oficiais e gratuitas.”; CNPJ → aviso “No programa, a consulta usa só fontes oficiais e gratuitas.”; CEP → aviso “No programa, a consulta usa só fontes oficiais e gratuitas.”

### Documentos · `escritorio/documentos`

- Título: Documentos do escritório
- Tabelas: Documento / Etiqueta / Guardar até / Situação
- Botões e linhas clicáveis: Registrar devolução → muda a tela; Pedir descarte → muda a tela

### Equipes · `escritorio/equipes`

- Título: Equipes e substituição
- Tabelas: Pessoa / Casos / Prazos na semana / Substituto
- Botões e linhas clicáveis: Definir → muda a tela

### Atendimento · `escritorio/atendimento`

- Título: Atendimento
- Botões e linhas clicáveis: Aprovar resposta → muda a tela

### Autorizações · `escritorio/autorizacoes`

- Título: Autorizações de clientes
- Tabelas: Cliente / Permitiu / Desde / Ação
- Botões e linhas clicáveis: Cancelar → muda a tela

### Conflito de interesses · `escritorio/barreira`

- Título: Conflito de interesses
- Botões e linhas clicáveis: Bloquear acesso da equipe do caso → muda a tela

### Custas · `escritorio/custas`

- Título: Custas, preparo e depósitos
- Tabelas: O quê / Caso / Vence / Valor / Comprovante
- Botões e linhas clicáveis: Anexar → muda a tela

### Execução · `escritorio/execucao`

- Título: Cumprimento de sentença
- Botões e linhas clicáveis: Abrir → `escritorio/calculos`

### Acordos · `escritorio/acordos`

- Título: Acordos
- Tabelas: Caso / Proposta / Autorização / Parcelas
- Botões e linhas clicáveis: Registrar autorização → muda a tela

### Encerramento · `escritorio/encerramento`

- Título: Encerrar um caso
- Botões e linhas clicáveis: Marcar → muda a tela

### Sustentação oral · `escritorio/sustentacao`

- Título: Sustentação oral
- Blocos: Antes de começar; Quem participa; Fases
- Botões e linhas clicáveis: Trocar o rito → `tribunal`; Conferi, começar a sessão → muda a tela

### Mudança na lei · `escritorio/impacto`

- Título: Mudança na lei
- Blocos: Tema de exemplo 1 mudou em 08/03/2027
- Botões e linhas clicáveis: Criar tarefas → muda a tela; Marcar para revisão → muda a tela

### Dados por tribunal · `escritorio/orgaos`

- Título: Dados por tribunal
- Tabelas: Órgão / Assunto / Casos vistos / Tempo do meio

### Memória de teses · `escritorio/teses`

- Título: Memória de teses do escritório
- Tabelas: Tese / Aceita / Rejeitada

### Relatório ao cliente · `escritorio/relatorio`

- Título: Relatório para o cliente empresa
- Tabelas: Caso / Fase / Próximo passo
- Botões e linhas clicáveis: Gerar relatório → aviso “No programa, sai em Word ou PDF, com o timbre do escritório.”

### Relacionamento · `escritorio/contatos`

- Título: Relacionamento com clientes
- Tabelas: Pessoa / Etapa / Próximo contato

### Conectar minha IA · `config/ia`

- Título: Conectar minha IA
- Blocos: ChatGPT; Claude; Chave de API; OpenRouter; IA neste computador
- Botões e linhas clicáveis: Entrar com ChatGPT → `config/ia-gpt`; Entrar com Claude → `config/ia-claude`; Colar chave de API → `config/ia-api`; Autorizar → `config/ia-openrouter`; Preparar → `config/ia-local`; Trocar nomes → muda a tela

### Conectar ChatGPT · `config/ia-gpt`

- Título: Conectar ChatGPT
- Blocos: Antes de entrar; O que você permite
- Campos: Identidade. Saber qual é a sua conta ChatGPT.; Uso do plano. Gastar a cota do seu plano ChatGPT nas tarefas que você pedir.
- Botões e linhas clicáveis: Conferir código → muda a tela; Entrar com ChatGPT → muda a tela; Cancelar → `config/ia`

### Conectar Claude · `config/ia-claude`

- Título: Conectar Claude
- Blocos: Antes de entrar; O que você permite
- Campos: Identidade. Saber qual é a sua conta Claude.; Uso do plano. Gastar a cota do seu plano Claude nas tarefas que você pedir.
- Botões e linhas clicáveis: Conferir código → muda a tela; Entrar com Claude → muda a tela; Cancelar → `config/ia`

### Conectar com chave de API · `config/ia-api`

- Título: Conectar com chave de API
- Campos: Empresa da IA OpenAI Anthropic (Claude) Google (Gemini) DeepSeek Qwen Outro endereço; Chave; Quem pode usar Só eu Todo o escritório, nos casos compartilhados; Limite de gasto por mês, em reais
- Botões e linhas clicáveis: Testar e guardar → envia o formulário; Onde consigo a chave? → aviso “No programa, abre a página oficial da empresa escolhida.”; Cancelar → `config/ia`

### Conectar OpenRouter · `config/ia-openrouter`

- Título: Conectar OpenRouter
- Blocos: Antes de entrar; O que você permite
- Campos: Identidade. Saber qual é a sua conta OpenRouter.; Uso do plano. Gastar os seus créditos do OpenRouter nas tarefas que você pedir.
- Botões e linhas clicáveis: Conferir código → muda a tela; Autorizar no OpenRouter → muda a tela; Cancelar → `config/ia`

### Usar a IA neste computador · `config/ia-local`

- Título: Usar a IA neste computador
- Botões e linhas clicáveis: Instalar o modelo e testar → muda a tela; Cancelar → `config/ia`

### Modelos e gastos · `config/modelos`

- Título: Modelos e gastos
- Blocos: Este mês
- Botões e linhas clicáveis: Usar → aviso “Modo Economia escolhido, só nesta prévia.”; Usar → aviso “Modo Máxima qualidade escolhido, só nesta prévia.”

### Custo de um processo · `config/custo`

- Título: Quanto custa analisar um processo
- Campos: Páginas do processo; Modo Economia Automático Máxima qualidade Conta ChatGPT ou Claude IA dentro do computador

### Papel timbrado · `config/timbrado`

- Título: Papel timbrado
- Blocos: Modelo; Cor; CARTA
- Campos: Documento Carta Procuração Contrato de honorários Proposta de honorários Notificação extrajudicial Recibo Declaração; Outra cor; Logotipo do escritório; Nome do escritório; Linha de apoio; Quem assina; OAB; Telefone; E-mail; Endereço
- Botões e linhas clicáveis: Imprimir ou salvar em PDF → muda a tela; Faixa lateral → muda a tela; Clássico → muda a tela; Cabeçalho cheio → muda a tela; Discreto → muda a tela; Moldura → muda a tela; Cor marrom → muda a tela; Cor azul-marinho → muda a tela; Cor azul → muda a tela; Cor verde → muda a tela; Cor vinho → muda a tela; Cor grafite → muda a tela; Gerar Word → aviso “No programa, sai um arquivo Word que você pode editar.”; Salvar como padrão → aviso “No programa, este timbre passa a valer para todo o escritório.”; Importar meu timbre em Word → aviso “No programa, você também pode usar o timbre que o escritório já tem.”

### Regras de negociação · `config/regras`

- Título: Regras de negociação
- Tabelas: Cláusula / Preferido / Aceitável / Recusar

### Pessoas e papéis · `config/pessoas`

- Título: Pessoas e papéis
- Tabelas: Pessoa / Papel / Segundo fator

### Contas e computadores · `config/contas`

- Título: Contas e computadores
- Botões e linhas clicáveis: Encerrar sessão → aviso “No programa, a sessão cai na hora.”; Trocar → aviso “No programa, pede a senha da outra pessoa.”

### Outro escritório · `config/escritorios`

- Título: Conectar com outro escritório
- Botões e linhas clicáveis: Checar conflito → muda a tela

### Integrações · `config/integracoes`

- Título: Integrações
- Botões e linhas clicáveis: Google Drive → muda a tela; Diário de Justiça Eletrônico e DataJud → muda a tela; Agenda e contatos do Google → muda a tela; Microsoft: agenda, contatos e OneDrive → muda a tela; E-mail do escritório → muda a tela; WhatsApp do escritório → muda a tela; Assinatura eletrônica → muda a tela

### Programas conectados · `config/conectados`

- Título: Programas conectados
- Botões e linhas clicáveis: Retirar acesso → aviso “No programa, o acesso cai na hora.”; Conectar outro programa → muda a tela

### Servidor do escritório · `config/servidor`

- Título: Servidor do escritório
- Campos: Endereço do servidor
- Botões e linhas clicáveis: Salvar e conectar → envia o formulário

### Suplemento do Word · `config/word`

- Título: Suplemento para o Word
- Blocos: RÉPLICA; DZ23 no Word
- Botões e linhas clicáveis: fls. 41 → abre a página dos autos; Instalar no Word → aviso “No programa, instala com um clique.”

### Perfil e segurança · `config/perfil`

- Título: Perfil e segurança
- Botões e linhas clicáveis: Trocar → aviso “No programa, pede a senha atual e o segundo fator.”; Windows Hello → muda a tela; Tema escuro → muda a tela

### Travas de sigilo · `config/sigilo`

- Título: Travas de sigilo
- Blocos: Teste com texto de exemplo

### Cópia de segurança · `config/copia`

- Título: Cópia de segurança
- Botões e linhas clicáveis: Copiar agora → aviso “Cópia de exemplo feita, só nesta prévia.”; Cópia automática → muda a tela; Restaurar → aviso “No programa, a restauração é guiada e faz uma cópia do estado atual antes.”

### Se roubarem o computador · `config/roubo`

- Título: Se roubarem o computador
- Botões e linhas clicáveis: Bloqueio automático → muda a tela; Ver passos → aviso “No programa, abre o passo a passo de cada conta.”; Ver cópias → `config/copia`

### Auditoria · `config/auditoria`

- Título: Auditoria
- Tabelas: Quando / Quem / O que fez / Onde

### Atualização · `config/atualizacao`

- Título: Atualização
- Botões e linhas clicáveis: Atualizar às 20h → aviso “Atualização marcada, só nesta prévia.”

### Meus dados · `config/dados`

- Título: Meus dados
- Botões e linhas clicáveis: Exportar → aviso “No programa, gera um arquivo com senha.”; Escolher caso → aviso “No programa, pede confirmação e segundo fator.”

### Livre para usar · `config/livre`

- Título: Livre para usar

### Ferramentas extras · `config/ferramentas`

- Título: Ferramentas extras
- Blocos: Ditado por voz; Ferramentas de PDF; Doutrina; Extensão para tribunais; Acompanhar tribunal com senha; Assistentes do escritório
- Botões e linhas clicáveis: Começar a ditar → aviso “Função mostrada como exemplo. Chega depois do piloto.”; Escolher PDF → aviso “Função mostrada como exemplo. Chega depois do piloto.”; Buscar → aviso “Função mostrada como exemplo. Chega depois do piloto.”; Instalar → aviso “Função mostrada como exemplo. Chega depois do piloto.”; Configurar → aviso “Função mostrada como exemplo. Chega depois do piloto.”; Criar → aviso “Função mostrada como exemplo. Chega depois do piloto.”

### Ajuda · `config/ajuda`

- Título: Ajuda
- Campos: O que você precisa?
- Botões e linhas clicáveis: Abrir → `novo`; Abrir → `config/ia`; Abrir → `escritorio/prazos`; Abrir → `config/timbrado`; Abrir → `sessao/tv05`; Abrir → `caso/peca`; Abrir → `config/copia`

### Sobre o programa · `config/sobre`

- Título: Sobre o programa
- Botões e linhas clicáveis: Conferir → aviso “No programa, compara a assinatura do arquivo instalado.”

### Usar de qualquer lugar · `nuvem/acesso`

- Título: Usar de qualquer lugar
- Botões e linhas clicáveis: Escritório na nuvem → muda a tela; Helena Duarte na nuvem → muda a tela

### Portal do cliente · `nuvem/portal`

- Título: Portal do cliente
- Botões e linhas clicáveis: Enviar documento → muda a tela

### Entrar com Google, Microsoft ou Apple · `nuvem/entrada`

- Título: Entrada com conta externa
- Botões e linhas clicáveis: Continuar com Google → aviso “No programa, abre a página de entrada da Google.”; Continuar com Microsoft → aviso “No programa, abre a página de entrada da Microsoft.”; Continuar com Apple → aviso “No programa, abre a página de entrada da Apple.”

### Outros assistentes (MCP) · `nuvem/mcp`

- Título: Conexão com outros assistentes de IA
- Blocos: Assistentes ligados
- Botões e linhas clicáveis: Ler lista de casos → muda a tela; Ler documentos escolhidos → muda a tela; Criar rascunho → muda a tela; Desligar → muda a tela

### IA do escritório · `nuvem/cota`

- Título: IA compartilhada, com cota por pessoa
- Tabelas: Pessoa / Limite no mês / Usado

### Aplicativo de celular · `celular`

- Título: Aplicativo de celular
- Blocos: Aprovar peça; Ficha do caso; Avisos
- Botões e linhas clicáveis: Resolver pendências → `caso/peca`; fls. 23 → abre a página dos autos; fls. 41 → abre a página dos autos; fls. 124 → abre a página dos autos

### Carteira e massa · `empresa/carteira`

- Título: Carteira e contencioso de massa
- Tabelas: Assunto / Processos / Causa principal / Ação
- Botões e linhas clicáveis: Aprovar tese-padrão → muda a tela; Conferir amostra → muda a tela

### Contratos e alçada · `empresa/contratos`

- Título: Contratos com fluxo e alçada
- Tabelas: Contrato / Pedido por / Valor / Precisa de
- Botões e linhas clicáveis: Aprovar → muda a tela

### Provisões · `empresa/provisoes`

- Título: Provisões e contingências
- Tabelas: Processo / Classificação / Valor / Situação
- Botões e linhas clicáveis: Rever → muda a tela; Fechar março de 2027 → muda a tela

### Riscos e auditorias · `empresa/riscos`

- Título: Riscos, compliance, governança e auditorias
- Blocos: Auditoria interna; Canal de denúncia
- Tabelas: Risco / Dono / Nota / Plano
- Botões e linhas clicáveis: Anexar evidência → muda a tela

### Escritórios terceirizados · `empresa/terceirizados`

- Título: Escritórios terceirizados
- Tabelas: Escritório / Casos / No prazo / Honorários no mês

### Indicadores · `empresa/indicadores`

- Título: Indicadores executivos
- Blocos: 1.284; R$ 4,2 milhões; 7 meses
- Botões e linhas clicáveis: Ver a lista → `empresa/carteira`

### Aprovações e alçadas · `empresa/alcadas`

- Título: Aprovações e alçadas
- Tabelas: Até / Quem aprova

### Trilhas · `treino/trilhas`

- Título: Centro de Treinamento
- Blocos: Fundamentos; Construção de peças; Preparação de perguntas; Audiências; Júri; Sustentação oral; Avaliação da argumentação; Ética, sigilo e IA
- Botões e linhas clicáveis: Começar → `treino/exercicio`; Começar → `sessao/tv16`; Começar → `sessao/tv07`; Começar → `sessao/tv05`; Começar → `sessao/tv14`; Começar → `treino/avaliacao`; Começar → `treino/etica`

### Exercício · `treino/exercicio`

- Título: Exercício: qual prova sustenta o pedido?
- Blocos: Critérios, vistos antes de responder
- Campos: Escreva a sua resposta e cite a página
- Botões e linhas clicáveis: Enviar para avaliação → envia o formulário

### Avaliação · `treino/avaliacao`

- Título: Avaliação por critérios
- Botões e linhas clicáveis: Abrir o exercício → `treino/exercicio`

### Ética e armadilhas · `treino/etica`

- Título: Ache as armadilhas
- Botões e linhas clicáveis: Marcar → muda a tela

### Casos inventados · `treino/casos`

- Título: Banco de casos inventados
- Tabelas: Caso / Nível / Revisado por

### Primeiro uso · `ativar`

- Título: Bem-vindo
- Campos: Chave de ativação
- Botões e linhas clicáveis: Ativar → envia o formulário; Abrir arquivo da chave → aviso “Aqui abre a janela de arquivos do Windows.”

### Preparar o programa · `comeco`

- Título: Escolher como usar
- Botões e linhas clicáveis: Conectar → `config/servidor`; Continuar → muda a tela

### Quando algo dá errado · `avisos`

- Título: Quando algo dá errado
- Blocos: Sem internet; A IA está fora do ar; Limite de gasto atingido; Arquivo não abre; Sem permissão; Lista vazia
- Botões e linhas clicáveis: Trabalhar sem internet → aviso “Mensagem de exemplo.”; Escolher outra IA → `config/ia`; Rever o limite → `config/modelos`; Enviar de novo → aviso “Mensagem de exemplo.”; Pedir acesso → aviso “Mensagem de exemplo.”; Abrir caso novo → `novo`

## Parte 3. Funções e requisitos do plano

### PROGRAMA NO PC DO ADVOGADO

```text
PROGRAMA NO PC DO ADVOGADO  [Lançamento]
├─ Instalar e começar  [Lançamento]
│  ├─ Instalador para Windows, com nome e logotipo do DZ23  [Lançamento]  · LOC-3, RQ-135, RQ-136
│  ├─ Chave de ativação gratuita, enviada pelo dono, uma vez só  [Lançamento]  · RQ-137
│  ├─ Escolha de uso: só neste computador (padrão) ou servidor do escritório  [Lançamento]  · §10.1; a conexão real chega na Nuvem
│  ├─ Conferência da máquina: memória, disco e modelo local  [Lançamento]  · RQ-50
│  ├─ Conta do administrador com segundo fator de acesso  [Lançamento]  · LOC-1
│  ├─ Duas chaves de recuperação: acesso e cópia de segurança  [Lançamento]  · RQ-52
│  └─ Guia para ligar e testar a IA  [Lançamento]  · §10.1
├─ Casos e autos  [Lançamento]
│  ├─ Lista de casos com filtros, prazo, situação e responsável  [Lançamento]  · §26
│  ├─ Envio de autos com pausa e retomada, até 20 mil páginas  [Lançamento]  · RQ-16, RQ-17
│  ├─ Inventário: o que chegou, o que falta e o que está repetido  [Lançamento]  · RQ-21, RQ-22
│  ├─ Leitura de documento escaneado, com aviso de página duvidosa  [Lançamento]  · RQ-03
│  ├─ Leitor de autos grandes, com a página ao lado da análise  [Lançamento]  · RQ-18a
│  ├─ Conversa sobre o processo (Sofia), sempre com a página de origem  [Lançamento]  · ADV-04
│  ├─ Busca em todos os casos  [Lançamento]  · RQ-69, desejável
│  ├─ Revisão em tabela: a mesma pergunta em muitos documentos  [Lançamento]  · RQ-131
│  ├─ Memória do caso e da pessoa, visível e apagável  [Lançamento]  · RQ-128
│  ├─ Auxiliares da Sofia trabalhando ao mesmo tempo  [Lançamento]  · RQ-129, desejável
│  └─ Áudio, vídeo e conversas como prova  [Escritório completo]  · RQ-77
├─ Análise do processo por todos os ângulos  [Lançamento]
│  ├─ Advogado do cliente  [Lançamento]  · RQ-70
│  ├─ Advogado da parte contrária  [Lançamento]  · RQ-70
│  ├─ Acusação ou Ministério Público (simulado), quando atua no rito  [Por área do Direito]  · RQ-70
│  ├─ Visão do juiz (simulada)  [Lançamento]  · RQ-70
│  ├─ Auditor técnico: citações, completude e contradições  [Lançamento]  · RQ-70
│  ├─ Cliente ou vítima  [Lançamento]  · RQ-70
│  ├─ Matriz de provas: alegação, prova e situação  [Lançamento]  · RQ-04
│  ├─ Mapa do que foi e do que não foi contestado  [Escritório básico]  · RQ-75
│  └─ Radar de nulidades a cada movimentação  [Escritório completo]  · RQ-78
├─ Quadro estratégico do caso  [Tribunal Virtual]  · RQ-92
│  ├─ Pontos controvertidos, contradições, lacunas e nulidades a examinar  [Tribunal Virtual]  · §13.2
│  └─ Origem em cada linha, com fato separado de inferência  [Tribunal Virtual]  · RQ-92
├─ DZ23 Tribunal Virtual  [Tribunal Virtual]
│  ├─ Escolha do rito, elenco e limites de cada papel  [Tribunal Virtual]  · RQ-93, RQ-94
│  ├─ Sessão com pausa, retomada, achados e ata simulada  [Tribunal Virtual]  · RQ-95
│  ├─ Juizado, conciliação, perguntas e laudo pericial  [Tribunal Virtual]  · TV-01, TV-02, TV-16, TV-17
│  ├─ Conferência inicial, revisão e confirmação do advogado antes da ata  [Tribunal Virtual]  · RQ-95
│  ├─ Interrogatório e inquirição: teste de perguntas, sem treinar resposta  [Tribunal Virtual]  · RQ-96, TV-16
│  ├─ Tribunal do Júri completo, do plenário aos quesitos, com cronômetro  [Por área do Direito]  · RQ-98, TV-05
│  ├─ Jurados simulados: sete leituras de leigos, sem voto nem tendência  [Por área do Direito]  · RQ-98
│  ├─ Instrução cível e processo cível comum  [Por área do Direito]  · TV-03, TV-06
│  ├─ Audiência criminal  [Por área do Direito]  · TV-04
│  ├─ Audiência trabalhista  [Por área do Direito]  · TV-07
│  ├─ Contencioso tributário  [Por área do Direito]  · TV-08
│  ├─ Previdenciário  [Por área do Direito]  · TV-09
│  ├─ Processo administrativo e disciplinar  [Por área do Direito]  · TV-10
│  ├─ Eleitoral  [Por área do Direito]  · TV-11
│  ├─ Mediação e arbitragem  [Por área do Direito]  · TV-12, TV-13
│  ├─ Sustentação oral, recursos e instâncias superiores  [Tribunal Virtual]  · TV-14, TV-15
│  └─ Cadeia de custódia das provas  [Tribunal Virtual]  · RQ-123
├─ Contratos e pareceres  [Consultivo]
│  ├─ Análise de contrato, cláusulas e comparação de versões  [Consultivo]  · RQ-102
│  ├─ Parecer com premissas e posições contrárias  [Consultivo]  · RQ-103
│  ├─ Regras de negociação do escritório  [Consultivo]  · RQ-134
│  └─ Vigência, renovação e obrigações  [Consultivo]  · RQ-104
├─ Sala de debate  [Lançamento]
│  ├─ IAs de origens diferentes defendendo e atacando a tese  [Lançamento]  · RQ-07
│  ├─ O advogado entra, pausa, corrige e retoma  [Lançamento]  · RQ-07
│  ├─ Simulação do processo, etapa por etapa  [Lançamento]  · RQ-30a
│  └─ Limite de gasto e custo na tela  [Lançamento]  · RQ-12
├─ Pedidos e peças  [Lançamento]
│  ├─ Construtor de pedidos: fato, prova, fundamento e requisito  [Lançamento]  · RQ-71
│  ├─ Força do pedido: forte, média, fraca ou não avaliável, com o que falta  [Lançamento]  · RQ-72a, RQ-72b
│  ├─ Editor com versões e comparação  [Lançamento]  · ADV-03
│  ├─ Alterações da IA no Word, aceitas uma a uma  [Lançamento]  · RQ-132
│  ├─ Word, planilha e apresentação dentro do programa  [Lançamento]  · RQ-133
│  ├─ Conferência de lei e jurisprudência, com bloqueio de citação falsa  [Lançamento]  · RQ-05, RQ-06
│  ├─ Aprovação do advogado com segundo fator de acesso  [Lançamento]  · RQ-08
│  ├─ Peça com timbre em Word e PDF/A, dividida para protocolo  [Lançamento]  · RQ-88a
│  ├─ Papel timbrado: modelos, cor e logotipo do escritório  [Lançamento]  · RQ-88a, com o adendo do papel timbrado
│  ├─ Pacote de evidência: da frase da peça até a página  [Escritório básico]  · RQ-76
│  ├─ Roteiros prontos de tarefa em português  [Escritório básico]  · RQ-130
│  ├─ Modelos e teses do escritório  [Escritório básico]  · ADV-17
│  ├─ Documento visual  [Escritório básico]  · RQ-66
│  ├─ Recursos: cabimento, prazo, preparo e admissibilidade  [Escritório completo]  · RQ-61
│  ├─ Histórico de sucesso por pedido, com dados reais  [Escritório completo]  · RQ-73
│  └─ Suplemento para o Word  [Escritório básico]  · RQ-81
├─ IA da própria pessoa  [Lançamento]
│  ├─ Conta ChatGPT (Codex) de cada advogado, com a autorização registrada  [Lançamento]  · RQ-53
│  ├─ Conta Claude (Claude Code) de cada advogado, com a autorização registrada  [Lançamento]  · RQ-53
│  ├─ Chave de API, inclusive a da empresa nos casos compartilhados  [Lançamento]  · RQ-48
│  ├─ OpenRouter  [Lançamento]  · RQ-53, desejável
│  ├─ Modelo no próprio computador  [Lançamento]  · §10.1
│  ├─ Custo estimado de um processo, antes de começar  [Lançamento público]  · ADV-07b
│  └─ Escolha automática do modelo mais barato que dá conta  [Lançamento]  · RQ-89a, RQ-89b
├─ Integrações  [Lançamento]
│  ├─ Central de integrações, tudo desligado até a pessoa ligar  [Lançamento]  · RQ-138
│  ├─ Google Drive: trazer os arquivos escolhidos  [Lançamento]  · RQ-46
│  ├─ Diário de Justiça Eletrônico e DataJud, do CNJ  [Escritório básico]  · ADV-15a
│  ├─ Agenda e contatos do Google e da Microsoft, OneDrive  [Escritório básico]  · RQ-44 a RQ-46
│  └─ E-mail, WhatsApp, assinatura e cobrança do escritório  [Escritório completo]  · RQ-37, RQ-39, RQ-42, RQ-47
├─ Rotina do escritório  [Escritório básico]
│  ├─ Prazos com memória de cálculo  [Escritório básico]  · ADV-12
│  ├─ Publicações, intimações e andamentos  [Escritório básico]  · ADV-15a
│  ├─ Agenda, audiências e perícias  [Escritório básico]  · ADV-14, RQ-58
│  ├─ Clientes, contratos e conflito de interesses  [Escritório básico]  · RQ-31
│  ├─ Consulta inicial, entrevista e kit de abertura do caso  [Escritório básico]  · RQ-54, RQ-74
│  ├─ Prescrição e decadência  [Escritório básico]  · RQ-55
│  ├─ Precedentes, temas e súmulas  [Escritório básico]  · RQ-60
│  ├─ Cálculos de correção e juros  [Escritório básico]  · ADV-13a
│  ├─ Financeiro básico  [Escritório básico]  · RQ-33
│  ├─ Dossiê pronto para protocolo  [Escritório básico]  · RQ-57
│  ├─ Capa do processo, instâncias e apensos  [Escritório básico]  · RQ-105
│  ├─ Procurações, diligências e correspondentes  [Escritório básico]  · RQ-106, RQ-107
│  ├─ Documentos do escritório, com guarda e descarte  [Escritório básico]  · RQ-108
│  ├─ Equipes, substituição e atendimento  [Escritório básico]  · RQ-109, RQ-110
│  ├─ Tarefas e fluxos de trabalho  [Escritório básico]  · RQ-56a
│  ├─ Autorizações de clientes, com data e cancelamento  [Escritório básico]  · RQ-124b
│  ├─ Execução, custas, acordos e encerramento do caso  [Escritório completo]  · RQ-62 a RQ-65
│  ├─ Financeiro completo, atendimento e painéis de gestão  [Escritório completo]  · RQ-37, RQ-38, RQ-40
│  ├─ Mudança na lei: casos e modelos afetados  [Escritório completo]  · RQ-83
│  ├─ Memória de teses aceitas e rejeitadas  [Escritório completo]  · RQ-82
│  ├─ Dados medidos por tribunal, sem previsão de resultado  [Escritório completo]  · RQ-36
│  ├─ Relatório para o cliente empresa  [Escritório completo]  · RQ-41
│  └─ Modo audiência e sustentação oral  [Escritório completo]  · RQ-79, RQ-80
├─ Programas conectados por código  [Programas conectados]
│  ├─ PC central e outros computadores na rede do escritório  [Programas conectados]  · RQ-85
│  ├─ Liberar casos escolhidos ou o escritório inteiro  [Programas conectados]  · RQ-85
│  ├─ Ver quem tem acesso e retirar na hora  [Programas conectados]  · RQ-85
│  └─ Conexão entre escritórios diferentes, só com checagem de conflito  [Escritório básico]  · RQ-31, §10.1
├─ Administração e segurança  [Lançamento]
│  ├─ Pessoas, papéis e permissões  [Lançamento]  · §26
│  ├─ Contas, mais de um computador e troca de pessoa  [Lançamento]  · RQ-86
│  ├─ Livre para usar: ativado, nunca trava nem depende do projeto  [Lançamento público]  · RQ-84
│  ├─ Ajuda com busca, dentro do programa  [Lançamento público]  · ADV-21
│  ├─ Sobre o programa: conferir instalador, licenças e créditos  [Lançamento público]  · RQ-87
│  ├─ Quando algo dá errado: aviso claro e próximo passo  [Lançamento]  · RQ-14
│  ├─ Cópia de segurança a cada 4 horas e restauração guiada  [Lançamento]  · RQ-52
│  ├─ Atualização do programa e da base jurídica  [Lançamento]  · LOC-5, RQ-51
│  ├─ Troca de nomes e documentos por marcadores antes da IA  [Lançamento]  · RQ-24
│  ├─ Travas para criança, vítima protegida e segredo de justiça  [Lançamento]  · §24.1
│  ├─ Proteção contra roubo do computador  [Lançamento]  · RQ-86
│  ├─ Registro de tudo o que foi feito  [Lançamento]  · §26
│  ├─ Eliminar um caso ou tudo, com segurança  [Lançamento]  · RQ-25b
│  └─ Exportar todos os casos de uma vez  [Lançamento público]  · RQ-88b
├─ Ferramentas extras  [Depois do piloto]
│  ├─ Ditado por voz e ferramentas de PDF  [Depois do piloto]  · ADV-18, ADV-19
│  ├─ Doutrina, com obras autorizadas  [Depois do piloto]  · ADV-20
│  ├─ Extensão e acompanhamento de tribunais, com autorização do advogado  [Depois do piloto]  · ADV-15b, ADV-16
│  └─ Assistentes criados pelo escritório  [Depois do piloto]  · ADV-17b
└─ Áreas do Direito  [Lançamento]
   ├─ Estado de cada área: planejada, implementada, testada, homologada ou liberada  [Lançamento público]  · RQ-101a, RQ-101b
   ├─ Piloto: consumidor e juizado  [Lançamento]  · §17.5
   ├─ 1ª onda: trabalhista, civil, bancário e securitário  [Por área do Direito]  · §17.5
   ├─ 2ª onda: previdenciário, saúde suplementar, imobiliário e trânsito  [Por área do Direito]  · §17.5
   ├─ 3ª onda: tributário, administrativo, recuperação judicial e médico  [Por área do Direito]  · §17.5
   ├─ 4ª onda: família, sucessões, infância e adolescência, pessoa com deficiência, educacional, digital, constitucional, regulatório, urbanístico, propriedade intelectual, agrário, ambiental e animal  [Por área do Direito]  · §17.5
   ├─ 5ª onda: penal, violência doméstica, eleitoral, militar, direitos humanos, povos indígenas e comunidades tradicionais, migratório, concorrencial, energia, minerário, marítimo, desportivo e arbitragem  [Por área do Direito]  · §17.5
   └─ 6ª onda: contratual, societário e aquisições, compliance, terceiro setor, startups, notarial, financeiro público, internacional, entretenimento e registro de propriedade intelectual  [Por área do Direito]  · §18
```

### DEPOIS

```text
DEPOIS  [Nuvem]
├─ Nuvem  [Nuvem]
│  ├─ Servidor do escritório: opção para escritório grande, com casos escolhidos um a um  [Nuvem]  · G-NUVEM
│  ├─ Usar de qualquer lugar, sem instalar  [Nuvem]  · G-NUVEM
│  ├─ Portal do cliente do escritório  [Nuvem]  · RQ-32
│  ├─ Entrada com Google, Microsoft e Apple  [Nuvem]  · RQ-43a, RQ-43c
│  ├─ Conexão com outros assistentes de IA (MCP)  [Nuvem]  · RQ-11, §11
│  └─ IA compartilhada do escritório, com cota por pessoa  [Nuvem]  · RQ-49, desejável
└─ Aplicativo de celular  [Celular]
   ├─ Aprovar peças com segundo fator de acesso  [Celular]  · ADV-10c
   ├─ Ver ficha do caso e páginas citadas  [Celular]  · RQ-18b
   └─ Avisos no celular  [Celular]  · §32.6
```

### EDIÇÕES SEPARADAS

```text
EDIÇÃO EMPRESARIAL  [Empresarial]
├─ Carteira e contencioso de massa  · RQ-111
├─ Contratos com fluxo e alçada  · RQ-112
├─ Provisões e contingências  · RQ-113
├─ Riscos, compliance, governança e auditorias  · RQ-114
├─ Escritórios terceirizados  · RQ-115
├─ Indicadores executivos  · RQ-116
└─ Aprovações e alçadas  · RQ-117

CENTRO DE TREINAMENTO  [Treinamento]
├─ Ambiente separado, só com casos inventados  · RQ-118, RQ-119
├─ Oito trilhas, com exercícios e sala simulada  · RQ-120a, RQ-120b
├─ Avaliação por critérios, revista pelo instrutor  · RQ-121
└─ Marca de exercício em tudo  · RQ-122
```

## O que fecha o 10/10

| Entrega | Estado emitido | Portão |
|---|---|---|
| Prova no Windows | — | G-BASE |
| Janela do programa | `DESKTOP_10_DE_10` | G-DESK |
| Programa para PC | `PROGRAMA_PC_10_DE_10` | G-APP-3 |
| Lançamento público | `FECHAMENTO_PILOTO` | FECHAMENTO_PILOTO |
| Programas conectados | `EDICAO_LOCAL_10_DE_10` | G-LOCAL-2 |
| Nuvem | `WEB_10_DE_10` | G-NUVEM |
| Celular | `MOBILE_10_DE_10` | G-MOB |
| Escritório básico | `ESCRITORIO_MINIMO_10_DE_10` | G-ESC-1 |
| Tribunal Virtual | `TRIBUNAL_VIRTUAL_10_DE_10` | G-TV |
| Treinamento | `TREINAMENTO_10_DE_10` | G-TREINO |
| Edição Empresarial | `EMPRESARIAL_10_DE_10` | G-EMP |
| Tudo | `SISTEMA_COMPLETO_10_DE_10` | plano §37.3 |
