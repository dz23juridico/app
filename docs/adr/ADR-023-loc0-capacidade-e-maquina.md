# ADR-023 — Baseline da LOC-0 e definição de máquina

Estado: `IMPLEMENTED/LOCAL_VERIFIED` para o coletor de baseline; LOC-0 não
homologada.

## Decisão

O programa registra um baseline bruto e reproduzível da máquina e do pacote por
meio de `programa/desktop/scripts/dz23/loc0-probe.mjs`. O resultado contém
plataforma, versão do sistema, arquitetura, modelo e número de CPUs, versão do
Node, memória total e livre, tamanho do pacote, espaço do diretório de dados,
quantidade de workers quando fornecida explicitamente e presença dos
componentes locais. O arquivo é escrito de forma atômica quando um caminho de
saída é informado.

O probe não declara máquina mínima, recomendada, capacidade por faixa ou
desempenho. Esses valores só podem ser definidos depois de medições em Windows
limpo conforme o protocolo do Plano Mestre §12.6/§32.9: 1.000, 5.000 e 20.000
páginas sintéticas, três repetições, hardware e workers registrados, memória,
disco, tempo p95 e falhas por página.

## Segurança e limites

- Nenhum conteúdo de autos, segredo ou dado pessoal é coletado pelo probe.
- O tamanho é calculado por leitura local; links simbólicos não são seguidos
  pelos testes do coletor.
- `limitStatus` permanece `NOT_DEFINED` até o dono aprovar os resultados da
  prova em Windows limpo.
- A ausência de um componente aparece no resultado; não há fallback que finja
  que o componente está empacotado.

## Evidência desta fatia

- Testes unitários do coletor cobrem medição de diretório, baseline explícito e
  ausência de limiares inventados.
- O comando `npm run loc0:probe --prefix programa/desktop` imprime o JSON bruto
  e aceita `appDir`, `dataDir`, arquivo de saída e quantidade de workers como
  argumentos posicionais. O quinto argumento permanece `null` quando não há
  medição fornecida; o coletor não assume que a quantidade de CPUs equivale aos
  workers do produto.
- A prova de 1.000/5.000/20.000 páginas e a validação em máquina Windows limpa
  continuam `NOT_TESTED`/`BLOQUEADO_POR_DONO` até haver as máquinas e o corpus
  sintético aprovados.

## Rollback

Remover somente `capacity.js`, seu teste, o script `loc0-probe.mjs`, o comando
de pacote e este ADR. Nenhum banco, dado do usuário ou migração é alterado.
