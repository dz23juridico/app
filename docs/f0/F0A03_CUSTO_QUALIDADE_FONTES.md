# F0A-03 — Custo e qualidade das fontes jurídicas

Fatia: AP-21. Estado: preparação documental, sem habilitação de fonte e sem
estimativa comercial. Autor da preparação: Codex. Este documento não inventa
preços, limites, SLA, cobertura ou qualidade de qualquer fornecedor.

## 1. Objetivo e limites

Antes de uma fonte entrar no motor de citações, o G3/G4/G5 precisa registrar
quanto custa usá-la, o que ela cobre, como sua atualização é comprovada e qual
é o fallback. O acervo `dz23juridico/leis-do-brasil` é tratado como candidato
local: no commit fixado em [F0A-02](F0A02_FONTES_LEGISLACAO.md) há somente
`LICENSE`, portanto não existe qualidade jurídica mensurável nesta versão.

Nenhum valor abaixo é preço de mercado. `PENDENTE` significa que a evidência
deve ser obtida na fonte oficial e anexada antes de qualquer contrato ou uso
com dado de caso.

## 2. Matriz de avaliação

| Fonte/grupo | Custo de consulta | Cota/limite | Cobertura a medir | Qualidade mínima | Fallback | Estado |
|---|---|---|---|---|---|---|
| Planalto / normas.leg.br | PENDENTE | PENDENTE | jurisdição, norma, redação e data | amostra com gabarito e versão recuperável | fonte oficial alternativa | NOT_EVALUATED |
| Tribunais e precedentes | PENDENTE por tribunal | PENDENTE por interface | tribunal, tipo, período, inteiro teor/metadado | link estável, data e contexto | não confirmar citação | NOT_EVALUATED |
| DataJud/CNJ | termos e limites a conferir | PENDENTE | número CNJ e metadados; não nome/CPF | resposta reproduzível e limitação visível | portal oficial autorizado | NOT_EVALUATED |
| Diários oficiais | PENDENTE por jurisdição | PENDENTE | órgão, período e publicação | recuperação de amostra e data de captura | fonte oficial da jurisdição | NOT_EVALUATED |
| `leis-do-brasil` local | sem preço confirmado | tamanho/atualização PENDENTE | inexistente no commit atual | corpus versionado, licença do conteúdo e vigência | fonte oficial avaliada | LICENSE_ONLY |

## 3. Protocolo de custo

Para cada conector aprovado, registrar em uma ficha versionada: identidade do
provedor, plano/termo aplicável, preço e moeda, unidade de cobrança, cota,
rate-limit, custo de armazenamento, custo de atualização, custo de erro e
data da consulta. Repetir a medida com um conjunto sintético fixo e sem dado
pessoal. A aplicação deve mostrar indisponibilidade sem transformar tentativa
falha em custo confirmado.

O cálculo de custo previsto deve ser uma faixa, não uma promessa:

```text
custo_estimado = consultas * unidade_de_cobranca
                + armazenamento
                + atualizacao
                + margem_de_falha
```

Cada parcela desconhecida mantém o resultado `PENDENTE`; não usar zero como
substituto de informação ausente.

## 4. Protocolo de qualidade

O avaliador deve preparar um gabarito sintético, aprovado por revisor jurídico,
com norma, artigo, redação, data de vigência, link e resultado esperado. Medir
por fonte: cobertura (itens encontrados/itens esperados), precisão (itens
corretos/itens retornados), atualidade, estabilidade do link, latência,
duplicidade e comportamento em indisponibilidade. Metadado de processo nunca
é tratado como inteiro teor.

Uma fonte só pode produzir `CONFIRMADA` depois de licença/termo, cobertura,
vigência e gabarito aprovados no portão aplicável. Caso contrário, o contrato
de saída é `INDISPONÍVEL` ou `NÃO CONFIRMADA`, com a razão e o link da fonte
quando houver.

## 5. Dependências e aceite

| Dependência | Dono/estado | Efeito |
|---|---|---|
| Recorte estadual/municipal do piloto | dono — `BLOQUEADO_POR_DONO` | impede declarar cobertura local |
| Termos/licenças dos fornecedores | revisor jurídico — pendente | impede habilitar fonte |
| Gabarito e dois revisores | pendente | impede medir qualidade |
| LOC-0 e composição do instalador | AP-20 | define armazenamento, atualização e capacidade |

Este documento está `IMPLEMENTED/STATIC`, não `PASS` de fonte, custo ou
qualidade. A revisão independente e o registro do revisor ficam no CHECKPOINT.
