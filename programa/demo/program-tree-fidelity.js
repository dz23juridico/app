/* AP-19: árvore da prévia oficial. Dados de referência de PREVIA_APP.html. */
(function (root) {
  "use strict";
  const tree = [
  {
    "n": "PROGRAMA NO PC DO ADVOGADO",
    "e": "Lançamento",
    "c": "",
    "r": null,
    "f": [
      {
        "n": "Instalar e começar",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Instalador para Windows, com nome e logotipo do DZ23",
            "e": "Lançamento",
            "c": "LOC-3, RQ-135, RQ-136",
            "r": "ativar",
            "f": []
          },
          {
            "n": "Chave de ativação gratuita, enviada pelo dono, uma vez só",
            "e": "Lançamento",
            "c": "RQ-137",
            "r": "ativar",
            "f": []
          },
          {
            "n": "Conferência da máquina: memória, disco e modelo local",
            "e": "Lançamento",
            "c": "RQ-50",
            "r": "comeco",
            "f": []
          },
          {
            "n": "Conta do administrador com segundo fator de acesso",
            "e": "Lançamento",
            "c": "LOC-1",
            "r": "comeco",
            "f": []
          },
          {
            "n": "Duas chaves de recuperação: acesso e cópia de segurança",
            "e": "Lançamento",
            "c": "RQ-52",
            "r": "comeco",
            "f": []
          },
          {
            "n": "Guia para ligar e testar a IA",
            "e": "Lançamento",
            "c": "§10.1",
            "r": "comeco",
            "f": []
          }
        ]
      },
      {
        "n": "Casos e autos",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Lista de casos com filtros, prazo, situação e responsável",
            "e": "Lançamento",
            "c": "§26",
            "r": "casos",
            "f": []
          },
          {
            "n": "Envio de autos com pausa e retomada, até 20 mil páginas",
            "e": "Lançamento",
            "c": "RQ-16, RQ-17",
            "r": "novo",
            "f": []
          },
          {
            "n": "Inventário: o que chegou, o que falta e o que está repetido",
            "e": "Lançamento",
            "c": "RQ-21, RQ-22",
            "r": "caso/inventario",
            "f": []
          },
          {
            "n": "Leitura de documento escaneado, com aviso de página duvidosa",
            "e": "Lançamento",
            "c": "RQ-03",
            "r": "caso/inventario",
            "f": []
          },
          {
            "n": "Leitor de autos grandes, com a página ao lado da análise",
            "e": "Lançamento",
            "c": "RQ-18a",
            "r": "caso/documentos",
            "f": []
          },
          {
            "n": "Conversa sobre o processo (Sofia), sempre com a página de origem",
            "e": "Lançamento",
            "c": "ADV-04",
            "r": "caso/sofia",
            "f": []
          },
          {
            "n": "Busca em todos os casos",
            "e": "Lançamento",
            "c": "RQ-69, desejável",
            "r": "busca",
            "f": []
          },
          {
            "n": "Revisão em tabela: a mesma pergunta em muitos documentos",
            "e": "Lançamento",
            "c": "RQ-131",
            "r": "tabela",
            "f": []
          },
          {
            "n": "Memória do caso e da pessoa, visível e apagável",
            "e": "Lançamento",
            "c": "RQ-128",
            "r": "caso/memoria",
            "f": []
          },
          {
            "n": "Auxiliares da Sofia trabalhando ao mesmo tempo",
            "e": "Lançamento",
            "c": "RQ-129, desejável",
            "r": "caso/auxiliares",
            "f": []
          },
          {
            "n": "Áudio, vídeo e conversas como prova",
            "e": "Escritório completo",
            "c": "RQ-77",
            "r": "caso/midia",
            "f": []
          }
        ]
      },
      {
        "n": "Análise do processo por todos os ângulos",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Advogado do cliente",
            "e": "Lançamento",
            "c": "RQ-70",
            "r": "caso/angulos",
            "f": []
          },
          {
            "n": "Advogado da parte contrária",
            "e": "Lançamento",
            "c": "RQ-70",
            "r": "caso/angulos",
            "f": []
          },
          {
            "n": "Acusação ou Ministério Público (simulado), quando atua no rito",
            "e": "Por área do Direito",
            "c": "RQ-70",
            "r": "caso/angulos",
            "f": []
          },
          {
            "n": "Visão do juiz (simulada)",
            "e": "Lançamento",
            "c": "RQ-70",
            "r": "caso/angulos",
            "f": []
          },
          {
            "n": "Auditor técnico: citações, completude e contradições",
            "e": "Lançamento",
            "c": "RQ-70",
            "r": "caso/angulos",
            "f": []
          },
          {
            "n": "Cliente ou vítima",
            "e": "Lançamento",
            "c": "RQ-70",
            "r": "caso/angulos",
            "f": []
          },
          {
            "n": "Matriz de provas: alegação, prova e situação",
            "e": "Lançamento",
            "c": "RQ-04",
            "r": "caso/provas",
            "f": []
          },
          {
            "n": "Mapa do que foi e do que não foi contestado",
            "e": "Escritório básico",
            "c": "RQ-75",
            "r": "caso/contestado",
            "f": []
          },
          {
            "n": "Radar de nulidades a cada movimentação",
            "e": "Escritório completo",
            "c": "RQ-78",
            "r": "caso/nulidades",
            "f": []
          }
        ]
      },
      {
        "n": "Quadro estratégico do caso",
        "e": "Tribunal Virtual",
        "c": "RQ-92",
        "r": "caso/quadro",
        "f": [
          {
            "n": "Pontos controvertidos, contradições, lacunas e nulidades a examinar",
            "e": "Tribunal Virtual",
            "c": "§13.2",
            "r": "caso/quadro",
            "f": []
          },
          {
            "n": "Origem em cada linha, com fato separado de inferência",
            "e": "Tribunal Virtual",
            "c": "RQ-92",
            "r": "caso/quadro",
            "f": []
          }
        ]
      },
      {
        "n": "DZ23 Tribunal Virtual",
        "e": "Tribunal Virtual",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Escolha do rito, elenco e limites de cada papel",
            "e": "Tribunal Virtual",
            "c": "RQ-93, RQ-94",
            "r": "tribunal",
            "f": []
          },
          {
            "n": "Sessão com pausa, retomada, achados e ata simulada",
            "e": "Tribunal Virtual",
            "c": "RQ-95",
            "r": "sessao/tv01",
            "f": []
          },
          {
            "n": "Juizado, conciliação, perguntas e laudo pericial",
            "e": "Tribunal Virtual",
            "c": "TV-01, TV-02, TV-16, TV-17",
            "r": "tribunal",
            "f": []
          },
          {
            "n": "Instrução, criminal, júri, trabalhista, tributário e demais ritos",
            "e": "Por área do Direito",
            "c": "§16.6",
            "r": "tribunal",
            "f": []
          },
          {
            "n": "Cadeia de custódia das provas",
            "e": "Tribunal Virtual",
            "c": "RQ-123",
            "r": "caso/custodia",
            "f": []
          }
        ]
      },
      {
        "n": "Contratos e pareceres",
        "e": "Consultivo",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Análise de contrato, cláusulas e comparação de versões",
            "e": "Consultivo",
            "c": "RQ-102",
            "r": "contratos/analise",
            "f": []
          },
          {
            "n": "Parecer com premissas e posições contrárias",
            "e": "Consultivo",
            "c": "RQ-103",
            "r": "contratos/parecer",
            "f": []
          },
          {
            "n": "Regras de negociação do escritório",
            "e": "Consultivo",
            "c": "RQ-134",
            "r": "regras",
            "f": []
          },
          {
            "n": "Vigência, renovação e obrigações",
            "e": "Consultivo",
            "c": "RQ-104",
            "r": "contratos/vigencia",
            "f": []
          }
        ]
      },
      {
        "n": "Sala de debate",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "IAs de origens diferentes defendendo e atacando a tese",
            "e": "Lançamento",
            "c": "RQ-07",
            "r": "caso/debate",
            "f": []
          },
          {
            "n": "O advogado entra, pausa, corrige e retoma",
            "e": "Lançamento",
            "c": "RQ-07",
            "r": "caso/debate",
            "f": []
          },
          {
            "n": "Simulação do processo, etapa por etapa",
            "e": "Lançamento",
            "c": "RQ-30a",
            "r": "caso/simulacao",
            "f": []
          },
          {
            "n": "Limite de gasto e custo na tela",
            "e": "Lançamento",
            "c": "RQ-12",
            "r": "caso/debate",
            "f": []
          }
        ]
      },
      {
        "n": "Pedidos e peças",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Construtor de pedidos: fato, prova, fundamento e requisito",
            "e": "Lançamento",
            "c": "RQ-71",
            "r": "caso/pedidos",
            "f": []
          },
          {
            "n": "Força do pedido: forte, média, fraca ou não avaliável, com o que falta",
            "e": "Lançamento",
            "c": "RQ-72a, RQ-72b",
            "r": "caso/pedidos",
            "f": []
          },
          {
            "n": "Editor com versões e comparação",
            "e": "Lançamento",
            "c": "ADV-03",
            "r": "caso/peca",
            "f": []
          },
          {
            "n": "Alterações da IA no Word, aceitas uma a uma",
            "e": "Lançamento",
            "c": "RQ-132",
            "r": "caso/peca",
            "f": []
          },
          {
            "n": "Word, planilha e apresentação dentro do programa",
            "e": "Lançamento",
            "c": "RQ-133",
            "r": "estudio",
            "f": []
          },
          {
            "n": "Conferência de lei e jurisprudência, com bloqueio de citação falsa",
            "e": "Lançamento",
            "c": "RQ-05, RQ-06",
            "r": "caso/peca",
            "f": []
          },
          {
            "n": "Aprovação do advogado com segundo fator de acesso",
            "e": "Lançamento",
            "c": "RQ-08",
            "r": "caso/peca",
            "f": []
          },
          {
            "n": "Peça com timbre em Word e PDF/A, dividida para protocolo",
            "e": "Lançamento",
            "c": "RQ-88a",
            "r": "timbrado",
            "f": []
          },
          {
            "n": "Roteiros prontos de tarefa em português",
            "e": "Escritório básico",
            "c": "RQ-130",
            "r": "roteiros",
            "f": []
          },
          {
            "n": "Modelos e teses do escritório",
            "e": "Escritório básico",
            "c": "ADV-17",
            "r": "biblioteca",
            "f": []
          },
          {
            "n": "Documento visual",
            "e": "Escritório básico",
            "c": "RQ-66",
            "r": "caso/visual",
            "f": []
          },
          {
            "n": "Recursos: cabimento, prazo, preparo e admissibilidade",
            "e": "Escritório completo",
            "c": "RQ-61",
            "r": "escritorio/recursos",
            "f": []
          },
          {
            "n": "Histórico de sucesso por pedido, com dados reais",
            "e": "Escritório completo",
            "c": "RQ-73",
            "r": "escritorio/gestao",
            "f": []
          },
          {
            "n": "Suplemento para o Word",
            "e": "Escritório básico",
            "c": "RQ-81",
            "r": "config/word",
            "f": []
          }
        ]
      },
      {
        "n": "IA da própria pessoa",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Conta ChatGPT (Codex) de cada advogado, com a autorização registrada",
            "e": "Lançamento",
            "c": "RQ-53",
            "r": "config/ia",
            "f": []
          },
          {
            "n": "Conta Claude (Claude Code) de cada advogado, com a autorização registrada",
            "e": "Lançamento",
            "c": "RQ-53",
            "r": "config/ia",
            "f": []
          },
          {
            "n": "Chave de API, inclusive a da empresa nos casos compartilhados",
            "e": "Lançamento",
            "c": "RQ-48",
            "r": "config/ia",
            "f": []
          },
          {
            "n": "OpenRouter",
            "e": "Lançamento",
            "c": "RQ-53, desejável",
            "r": "config/ia",
            "f": []
          },
          {
            "n": "Modelo no próprio computador",
            "e": "Lançamento",
            "c": "§10.1",
            "r": "config/ia",
            "f": []
          },
          {
            "n": "Custo estimado de um processo, antes de começar",
            "e": "Lançamento público",
            "c": "ADV-07b",
            "r": "config/custo",
            "f": []
          },
          {
            "n": "Escolha automática do modelo mais barato que dá conta",
            "e": "Lançamento",
            "c": "RQ-89a, RQ-89b",
            "r": "config/modelos",
            "f": []
          }
        ]
      },
      {
        "n": "Integrações",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Central de integrações, tudo desligado até a pessoa ligar",
            "e": "Lançamento",
            "c": "RQ-138",
            "r": "config/integracoes",
            "f": []
          },
          {
            "n": "Google Drive: trazer os arquivos escolhidos",
            "e": "Lançamento",
            "c": "RQ-46",
            "r": "config/integracoes",
            "f": []
          },
          {
            "n": "Diário de Justiça Eletrônico e DataJud, do CNJ",
            "e": "Escritório básico",
            "c": "ADV-15a",
            "r": "escritorio/publicacoes",
            "f": []
          },
          {
            "n": "Agenda e contatos do Google e da Microsoft, OneDrive",
            "e": "Escritório básico",
            "c": "RQ-44 a RQ-46",
            "r": "config/integracoes",
            "f": []
          },
          {
            "n": "E-mail, WhatsApp, assinatura e cobrança do escritório",
            "e": "Escritório completo",
            "c": "RQ-37, RQ-39, RQ-42, RQ-47",
            "r": "config/integracoes",
            "f": []
          }
        ]
      },
      {
        "n": "Rotina do escritório",
        "e": "Escritório básico",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Prazos com memória de cálculo",
            "e": "Escritório básico",
            "c": "ADV-12",
            "r": "escritorio/prazos",
            "f": []
          },
          {
            "n": "Publicações, intimações e andamentos",
            "e": "Escritório básico",
            "c": "ADV-15a",
            "r": "escritorio/publicacoes",
            "f": []
          },
          {
            "n": "Agenda, audiências e perícias",
            "e": "Escritório básico",
            "c": "ADV-14, RQ-58",
            "r": "escritorio/agenda",
            "f": []
          },
          {
            "n": "Clientes, contratos e conflito de interesses",
            "e": "Escritório básico",
            "c": "RQ-31",
            "r": "escritorio/clientes",
            "f": []
          },
          {
            "n": "Consulta inicial, entrevista e kit de abertura do caso",
            "e": "Escritório básico",
            "c": "RQ-54, RQ-74",
            "r": "escritorio/consulta",
            "f": []
          },
          {
            "n": "Prescrição e decadência",
            "e": "Escritório básico",
            "c": "RQ-55",
            "r": "caso/prescricao",
            "f": []
          },
          {
            "n": "Precedentes, temas e súmulas",
            "e": "Escritório básico",
            "c": "RQ-60",
            "r": "escritorio/precedentes",
            "f": []
          },
          {
            "n": "Cálculos de correção e juros",
            "e": "Escritório básico",
            "c": "ADV-13a",
            "r": "escritorio/calculos",
            "f": []
          },
          {
            "n": "Financeiro básico",
            "e": "Escritório básico",
            "c": "RQ-33",
            "r": "escritorio/financeiro",
            "f": []
          },
          {
            "n": "Dossiê pronto para protocolo",
            "e": "Escritório básico",
            "c": "RQ-57",
            "r": "pronta",
            "f": []
          },
          {
            "n": "Capa do processo, instâncias e apensos",
            "e": "Escritório básico",
            "c": "RQ-105",
            "r": "caso/capa",
            "f": []
          },
          {
            "n": "Procurações, diligências e correspondentes",
            "e": "Escritório básico",
            "c": "RQ-106, RQ-107",
            "r": "escritorio/procuracoes",
            "f": []
          },
          {
            "n": "Documentos do escritório, com guarda e descarte",
            "e": "Escritório básico",
            "c": "RQ-108",
            "r": "escritorio/documentos",
            "f": []
          },
          {
            "n": "Equipes, substituição e atendimento",
            "e": "Escritório básico",
            "c": "RQ-109, RQ-110",
            "r": "escritorio/equipes",
            "f": []
          },
          {
            "n": "Execução, custas, acordos e encerramento do caso",
            "e": "Escritório completo",
            "c": "RQ-62 a RQ-65",
            "r": "escritorio/execucao",
            "f": []
          },
          {
            "n": "Financeiro completo, atendimento e painéis de gestão",
            "e": "Escritório completo",
            "c": "RQ-37, RQ-38, RQ-40",
            "r": "escritorio/financeiro",
            "f": []
          },
          {
            "n": "Modo audiência e sustentação oral",
            "e": "Escritório completo",
            "c": "RQ-79, RQ-80",
            "r": "escritorio/audiencia",
            "f": []
          }
        ]
      },
      {
        "n": "Programas conectados por código",
        "e": "Programas conectados",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "PC central e outros computadores na rede do escritório",
            "e": "Programas conectados",
            "c": "RQ-85",
            "r": "config/conectados",
            "f": []
          },
          {
            "n": "Liberar casos escolhidos ou o escritório inteiro",
            "e": "Programas conectados",
            "c": "RQ-85",
            "r": "config/conectados",
            "f": []
          },
          {
            "n": "Ver quem tem acesso e retirar na hora",
            "e": "Programas conectados",
            "c": "RQ-85",
            "r": "config/conectados",
            "f": []
          },
          {
            "n": "Conexão entre escritórios diferentes, só com checagem de conflito",
            "e": "Escritório básico",
            "c": "RQ-31, §10.1",
            "r": "config/escritorios",
            "f": []
          }
        ]
      },
      {
        "n": "Administração e segurança",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Pessoas, papéis e permissões",
            "e": "Lançamento",
            "c": "§26",
            "r": "config/pessoas",
            "f": []
          },
          {
            "n": "Contas, mais de um computador e troca de pessoa",
            "e": "Lançamento",
            "c": "RQ-86",
            "r": "config/contas",
            "f": []
          },
          {
            "n": "Livre para usar: ativado, nunca trava nem depende do projeto",
            "e": "Lançamento público",
            "c": "RQ-84",
            "r": "config/livre",
            "f": []
          },
          {
            "n": "Ajuda com busca, dentro do programa",
            "e": "Lançamento público",
            "c": "ADV-21",
            "r": "config/ajuda",
            "f": []
          },
          {
            "n": "Sobre o programa: conferir instalador, licenças e créditos",
            "e": "Lançamento público",
            "c": "RQ-87",
            "r": "config/sobre",
            "f": []
          },
          {
            "n": "Cópia de segurança a cada 4 horas e restauração guiada",
            "e": "Lançamento",
            "c": "RQ-52",
            "r": "config/copia",
            "f": []
          },
          {
            "n": "Atualização do programa e da base jurídica",
            "e": "Lançamento",
            "c": "LOC-5, RQ-51",
            "r": "config/atualizacao",
            "f": []
          },
          {
            "n": "Troca de nomes e documentos por marcadores antes da IA",
            "e": "Lançamento",
            "c": "RQ-24",
            "r": "config/ia",
            "f": []
          },
          {
            "n": "Travas para criança, vítima protegida e segredo de justiça",
            "e": "Lançamento",
            "c": "§24.1",
            "r": "config/sigilo",
            "f": []
          },
          {
            "n": "Proteção contra roubo do computador",
            "e": "Lançamento",
            "c": "RQ-86",
            "r": "config/roubo",
            "f": []
          },
          {
            "n": "Registro de tudo o que foi feito",
            "e": "Lançamento",
            "c": "§26",
            "r": "config/auditoria",
            "f": []
          },
          {
            "n": "Eliminar um caso ou tudo, com segurança",
            "e": "Lançamento",
            "c": "RQ-25b",
            "r": "config/dados",
            "f": []
          },
          {
            "n": "Exportar todos os casos de uma vez",
            "e": "Lançamento público",
            "c": "RQ-88b",
            "r": "config/dados",
            "f": []
          }
        ]
      },
      {
        "n": "Áreas do Direito",
        "e": "Lançamento",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Estado de cada área: planejada, implementada, testada, homologada ou liberada",
            "e": "Lançamento público",
            "c": "RQ-101a, RQ-101b",
            "r": "areas",
            "f": []
          },
          {
            "n": "Piloto: consumidor e juizado",
            "e": "Lançamento",
            "c": "§17.5",
            "r": "areas",
            "f": []
          },
          {
            "n": "1ª onda: trabalhista, civil, bancário e securitário",
            "e": "Por área do Direito",
            "c": "§17.5",
            "r": "areas",
            "f": []
          },
          {
            "n": "2ª onda: previdenciário, saúde suplementar, imobiliário e trânsito",
            "e": "Por área do Direito",
            "c": "§17.5",
            "r": "areas",
            "f": []
          },
          {
            "n": "3ª onda: tributário, administrativo, recuperação judicial e médico",
            "e": "Por área do Direito",
            "c": "§17.5",
            "r": "areas",
            "f": []
          },
          {
            "n": "4ª onda: família e sucessões, digital, ambiental, educacional e outras",
            "e": "Por área do Direito",
            "c": "§17.5",
            "r": "areas",
            "f": []
          },
          {
            "n": "5ª onda: penal, eleitoral, militar, direitos humanos e outras",
            "e": "Por área do Direito",
            "c": "§17.5",
            "r": "areas",
            "f": []
          },
          {
            "n": "6ª onda: áreas consultivas, como contratos e compliance",
            "e": "Por área do Direito",
            "c": "§18",
            "r": "areas",
            "f": []
          }
        ]
      }
    ]
  },
  {
    "n": "DEPOIS",
    "e": "Nuvem",
    "c": "",
    "r": null,
    "f": [
      {
        "n": "Nuvem",
        "e": "Nuvem",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Usar de qualquer lugar, sem instalar",
            "e": "Nuvem",
            "c": "G-NUVEM",
            "r": "nuvem/acesso",
            "f": []
          },
          {
            "n": "Portal do cliente do escritório",
            "e": "Nuvem",
            "c": "RQ-32",
            "r": "nuvem/portal",
            "f": []
          },
          {
            "n": "Entrada com Google, Microsoft e Apple",
            "e": "Nuvem",
            "c": "RQ-43a, RQ-43c",
            "r": "nuvem/entrada",
            "f": []
          },
          {
            "n": "Conexão com outros assistentes de IA (MCP)",
            "e": "Nuvem",
            "c": "RQ-11, §11",
            "r": "nuvem/mcp",
            "f": []
          },
          {
            "n": "IA compartilhada do escritório, com cota por pessoa",
            "e": "Nuvem",
            "c": "RQ-49, desejável",
            "r": "nuvem/cota",
            "f": []
          }
        ]
      },
      {
        "n": "Aplicativo de celular",
        "e": "Celular",
        "c": "",
        "r": null,
        "f": [
          {
            "n": "Aprovar peças com segundo fator de acesso",
            "e": "Celular",
            "c": "ADV-10c",
            "r": "celular",
            "f": []
          },
          {
            "n": "Ver ficha do caso e páginas citadas",
            "e": "Celular",
            "c": "RQ-18b",
            "r": "celular",
            "f": []
          },
          {
            "n": "Avisos no celular",
            "e": "Celular",
            "c": "§32.6",
            "r": "celular",
            "f": []
          }
        ]
      }
    ]
  },
  {
    "n": "EDIÇÃO EMPRESARIAL",
    "e": "Empresarial",
    "c": "",
    "r": null,
    "f": [
      {
        "n": "Carteira e contencioso de massa",
        "e": "",
        "c": "RQ-111",
        "r": "empresa/carteira",
        "f": []
      },
      {
        "n": "Contratos com fluxo e alçada",
        "e": "",
        "c": "RQ-112",
        "r": "empresa/contratos",
        "f": []
      },
      {
        "n": "Provisões e contingências",
        "e": "",
        "c": "RQ-113",
        "r": "empresa/provisoes",
        "f": []
      },
      {
        "n": "Riscos, compliance, governança e auditorias",
        "e": "",
        "c": "RQ-114",
        "r": "empresa/riscos",
        "f": []
      },
      {
        "n": "Escritórios terceirizados",
        "e": "",
        "c": "RQ-115",
        "r": "empresa/terceirizados",
        "f": []
      },
      {
        "n": "Indicadores executivos",
        "e": "",
        "c": "RQ-116",
        "r": "empresa/indicadores",
        "f": []
      },
      {
        "n": "Aprovações e alçadas",
        "e": "",
        "c": "RQ-117",
        "r": "empresa/alcadas",
        "f": []
      }
    ]
  },
  {
    "n": "CENTRO DE TREINAMENTO",
    "e": "Treinamento",
    "c": "",
    "r": null,
    "f": [
      {
        "n": "Ambiente separado, só com casos inventados",
        "e": "",
        "c": "RQ-118, RQ-119",
        "r": "treino/casos",
        "f": []
      },
      {
        "n": "Oito trilhas, com exercícios e sala simulada",
        "e": "",
        "c": "RQ-120a, RQ-120b",
        "r": "treino/trilhas",
        "f": []
      },
      {
        "n": "Avaliação por critérios, revista pelo instrutor",
        "e": "",
        "c": "RQ-121",
        "r": "treino/avaliacao",
        "f": []
      },
      {
        "n": "Marca de exercício em tudo",
        "e": "",
        "c": "RQ-122",
        "r": "treino/trilhas",
        "f": []
      }
    ]
  }
];

  const selections = new WeakMap();
  const bindings = new WeakMap();
  const stages = ["Todas", ...new Set((function collect(nodes) {
    return nodes.flatMap(node => [node.e, ...collect(node.f)]);
  })(tree).filter(Boolean))];

  function render(route, state, helpers) {
    if (route !== "arvore") return null;
    const stage = selections.get(state) || "Todas";
    const matches = node => stage === "Todas" || node.e === stage || node.f.some(matches);
    function branch(node, depth) {
      if (!matches(node)) return "";
      const badge = node.e
        ? '<span class="status-badge">' + helpers.esc(node.e) + '</span>' : "";
      if (node.f.length) {
        return '<details class="card" ' + (depth === 0 || (stage !== "Todas" && depth < 2) ? "open" : "") +
          '><summary><strong>' + helpers.esc(node.n) + '</strong> ' + badge +
          '</summary><div class="tree-children">' + node.f.map(child => branch(child, depth + 1)).join("") +
          '</div></details>';
      }
      return '<div class="item"><div><strong>' + helpers.esc(node.n) + '</strong>' +
        (node.c ? '<p>' + helpers.esc(node.c) + '</p>' : "") + '</div><div>' + badge +
        (node.r ? helpers.go(node.r, "Ver a tela", "btn-secondary") : "") + '</div></div>';
    }
    return '<section data-dz-program-tree>' +
      helpers.title("Árvore do programa", "Tudo o que está no plano novo e quando chega. Abra um ramo e vá direto à tela.") +
      '<div role="group" aria-label="Filtrar por etapa" class="actions">' +
      stages.map(s => '<button type="button" class="btn-secondary" data-dz-tree-stage="' +
        helpers.esc(s) + '" aria-pressed="' + (stage === s) + '">' + helpers.esc(s) + '</button>').join("") +
      '</div><div>' + tree.map(node => branch(node, 0)).join("") + '</div></section>';
  }
  render.bind = function (container, state, helpers) {
    const previous = bindings.get(container);
    if (previous) container.removeEventListener("click", previous);
    const listener = event => {
      const button = event.target.closest?.("[data-dz-tree-stage]");
      const section = button?.closest("[data-dz-program-tree]");
      const stage = button?.dataset.dzTreeStage;
      if (!section || !container.contains(section) || !stages.includes(stage)) return;
      event.preventDefault();
      selections.set(state, stage);
      const template = container.ownerDocument.createElement("template");
      template.innerHTML = render("arvore", state, helpers);
      const next = template.content.firstElementChild;
      section.replaceWith(next);
      [...next.querySelectorAll("[data-dz-tree-stage]")]
        .find(el => el.dataset.dzTreeStage === stage)?.focus();
    };
    container.addEventListener("click", listener);
    bindings.set(container, listener);
    return () => {
      container.removeEventListener("click", listener);
      if (bindings.get(container) === listener) bindings.delete(container);
    };
  };
  render.routes = ["arvore"];
  root.DZProgramTreeFidelity = render;
})(typeof window !== "undefined" ? window : globalThis);
