# F0A-01 — Registro de preparação para revisão independente de licenças

**Fatia:** AP-21 / F0A-01  
**Estado:** `PREPARAÇÃO — NOT_VERIFIED`  
**Autor desta preparação:** Codex  
**Data:** 30/12/2026  
**Documento relacionado:** [`G1_LICENCAS.md`](G1_LICENCAS.md)

## Limite deste documento

Este arquivo organiza a evidência disponível e o trabalho que ainda precisa de
uma revisão independente. Ele **não** é parecer jurídico, não substitui a
revisão feita por alguém que não participou do G1 e não habilita nenhum
repositório, acervo, dependência ou licença para distribuição.

Não foi atribuído resultado de revisor que não tenha sido executado nesta
sessão. A AP-21 permanece aberta até que o CHECKPOINT registre revisor,
resultado e commit avaliados, além da verificação transitiva exigida pelo
portão G1.

## Escopo fixado

| Item | Commit/versão | Evidência disponível | Estado desta preparação |
|---|---|---|---|
| `emidio-trancoso/advocacia-aberta` | `626b0cc46508e185b0b69bde7ff63ef36b79d771` | G1 registra LICENSE MIT | `STATIC — confirmar por revisor independente` |
| `criptogus/juridico-open` | `2eda07a4d9d77f851cd44180643b085bba238f57` | G1 registra código MIT e acervo `ctresb/leis` em submódulo | `STATIC — código e acervo devem ser separados` |
| `1kookieh/sistema-de-peticoes` | `853b5c032f6452f0af7b14c21c114e3b078ce44a` | G1 registra LICENSE MIT e manutenção parada desde maio/2026 | `STATIC — auditoria de dependências pendente` |
| `lucianumm/AuditorProcessual` | `c7468c8eff520f6bc31d194f2aea53531622c659` (`v1.0.0`) | G1 registra MIT na tag; `main` é PolyForm Noncommercial | `STATIC — somente a tag MIT pode ser considerada` |
| `walbarellos/LexNode` | `fbf0df2afb0d524e4675f796439c561a8f2c06ef` | G1 registra ausência de LICENSE | `BLOCKED — não copiar código` |
| `marcelogcardozo/processa-ai` | `57c762e3fe8cc07198b895163fd6ad6eb7d1e361` | G1 registra AGPL-3.0 e repositório arquivado | `STATIC — somente referência arquitetural` |
| `dz23juridico/leis-do-brasil` | `3d3b51d7f45f8b6f8e0b4891da1c811fead495a5` | árvore conferida contém somente `LICENSE`; snapshot tem SHA registrada em F0A-02 | `LICENSE_ONLY — sem corpus habilitável` |

Os commits acima são referências de auditoria. Nenhuma alteração neste
documento copia código desses repositórios.

## Separação obrigatória de permissões

Para cada componente reutilizado, a revisão deve avaliar separadamente:

1. licença do código-fonte;
2. licença do conteúdo, dataset ou acervo;
3. licença de dependências transitivas;
4. avisos de copyright e atribuição;
5. permissão de redistribuição no instalador do Windows;
6. obrigação de disponibilizar código-fonte ou modificações;
7. restrições comerciais, de serviço e de número de usuários.

Uma LICENSE MIT no repositório não comprova a licença do acervo, de um
submódulo ou de pacotes transitivos. O estado `LICENSE_ONLY` de
`leis-do-brasil` também não comprova conteúdo jurídico, cobertura, vigência ou
direito de redistribuir um corpus futuro.

## Pendências verificáveis

| ID | Verificação | Resultado atual | Estado |
|---|---|---|---|
| LIC-01 | Repetir a conferência dos arquivos LICENSE nos commits fixados, por revisor que não produziu o G1 | Não executada nesta sessão | `NOT_VERIFIED` |
| LIC-02 | Inspecionar NOTICE, submódulos e arquivos de licença do acervo `ctresb/leis` | G1 aponta pendência; F0A-02 mantém a avaliação em G5 | `NOT_VERIFIED` |
| LIC-03 | Gerar SBOM do conjunto efetivamente empacotado e classificar licenças transitivas | O G1 registra a pendência; ainda não há artefato de SBOM validado | `NOT_VERIFIED` |
| LIC-04 | Confirmar atribuições e textos de licença no instalador, sem trazer marca de terceiros | Não homologado nesta fatia | `NOT_VERIFIED` |
| LIC-05 | Avaliar compatibilidade da distribuição com o programa gratuito para terceiros | Requer revisão independente e decisão jurídica aplicável | `BLOCKED_BY_EXTERNAL_DEPENDENCY` |
| LIC-06 | Registrar revisor, parecer, commit e correções no CHECKPOINT | Ainda não registrado para F0A-01 | `NOT_VERIFIED` |

## Critério de fechamento

F0A-01 só pode mudar para `PASS`/`CI_VERIFIED` quando houver, no commit
avaliado:

- revisão independente documentada, com identidade do revisor e escopo;
- licença do código, do conteúdo e das dependências separadas;
- SBOM reproduzível do conjunto que realmente entra no instalador;
- atribuições e notices conferidos;
- bloqueio explícito para qualquer componente incompatível;
- resultado e SHA registrados no `docs/checkpoints/CHECKPOINT.md`;
- revisão jurídica/aceite aplicável, quando exigido pelo plano.

Até lá, o programa não anuncia código aberto, não habilita corpus jurídico não
avaliado e não trata a existência de uma LICENSE como autorização de uso
comercial ou redistribuição integral.

## Evidências consultadas

- `docs/f0/G1_LICENCAS.md` — registro histórico de autoverificação do G1.
- `docs/f0/F0A02_FONTES_LEGISLACAO.md` — catálogo de fontes e limites de
  `FON-14`.
- `docs/f0/F0A05_ROPA_FLUXO_DADOS.md` — estado local e limites de tratamento.
- `GOAL.md`, AP-21 — exigência de revisão independente, ROPA e modelo de
  ameaças atualizados por LOC-0.

**Rollback:** remover somente este arquivo; não remover G1, F0A-02 ou o
registro operacional do snapshot de leis.
