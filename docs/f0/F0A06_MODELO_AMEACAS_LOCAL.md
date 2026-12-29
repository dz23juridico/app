# F0-A06 — Modelo de ameaças do programa local

Fatia: AP-21. Estado: modelo inicial, baseado na arquitetura presente; não é
pentest nem declaração de segurança absoluta. Autor da preparação: Codex.

## 1. Ativos e fronteiras

Ativos: sessão e MFA, cofre de segredos, banco local, arquivos dos casos,
manifestos de auditoria, snapshot de leis e instalador. Fronteiras: pessoa ↔
Electron; Electron ↔ serviços `127.0.0.1`; serviço ↔ banco/pasta local; app ↔
`codeload.github.com`. Conteúdo de autos e arquivos baixados são entradas não
confiáveis.

## 2. Ameaças e controles

| ID | Ameaça | Impacto | Controle existente/proposto | Teste de falha |
|---|---|---|---|---|
| TM-01 | página remota chama IPC privilegiado | leitura de caso/segredo | origem exata, janela principal e modo local | chamada via origem remota retorna `not_authorized` |
| TM-02 | popup herda privilégio | exfiltração local | popup sem preload e `isMainFrame` | popup não obtém resultado |
| TM-03 | TAR com `..`, link ou tipo não regular | escrita fora do acervo/execução | HTTPS, SHA, limites e extração segura | arquivo malicioso é recusado |
| TM-04 | snapshot só com licença é tratado como lei | citação falsa | `contentStatus=license-only` e `unavailable` | busca não retorna resultado |
| TM-05 | credencial em log/erro | tomada de conta | cofre, mensagens sanitizadas e sem retorno de chave | scanner e teste de erro sem segredo |
| TM-06 | serviço local exposto na rede | acesso ao banco | binding `127.0.0.1` e teste negativo | conexão pelo IP da rede é recusada |
| TM-07 | tenant/caso misturado | divulgação de PII | autorização no servidor e teste A/B | usuário B não lê caso A |
| TM-08 | perda ou corrupção durante atualização | indisponibilidade/perda | cópia conferida, migração aditiva e rollback | interromper em cada etapa e restaurar |
| TM-09 | prompt injection em autos | ação indevida/vazamento | dados externos não confiáveis, least privilege e aprovação humana | instrução plantada não vira comando |
| TM-10 | dependência pública alterada | cadeia de suprimentos | commit/SHA fixados e verificação de pacote | hash divergente bloqueia instalação |

## 3. Riscos ainda abertos

O modelo não comprova cifragem em repouso, isolamento completo por caso,
restauração, atualização assinada, proteção do Windows Credential Vault,
pentest, OCR, IA local ou ambiente limpo. Esses itens pertencem a AP-20,
AP-22–25, AP-34, AP-70–74 e AP-83. Não usar este documento para liberar dado
real, provedor externo ou portão.

## 4. Critérios de reteste

Cada ameaça deve ter um teste automatizado ou roteiro reproduzível, evidência
com SHA e resultado `PASS`/`CI_VERIFIED`. Um controle descrito apenas em texto
permanece `NOT_VERIFIED`. Achado crítico/alto bloqueia o portão; ausência de
pentest não é aprovação implícita.
