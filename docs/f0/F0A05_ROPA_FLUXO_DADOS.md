# F0A-05 — ROPA e fluxo de dados da edição local

Fatia: AP-21. Estado: inventário inicial para dados sintéticos; não é RIPD,
parecer jurídico ou autorização para dado real. Autor da preparação: Codex.

## 1. Escopo

O inventário cobre o programa Windows local, o banco local, os arquivos dos
casos, o acervo jurídico baixado e os registros técnicos. O modo local não
envia autos, credenciais, chaves ou consultas jurídicas para a internet. Os
únicos tráfegos previstos nesta fase são o download HTTPS do snapshot público
fixado e atualizações explicitamente aprovadas no futuro. Provedores de IA,
portal, nuvem e MCP ficam fora desta missão.

## 2. Registro de tratamento

| Processo | Finalidade | Dados | Titulares | Base/decisão | Local/recebedor | Retenção | Estado |
|---|---|---|---|---|---|---|---|
| Conta local | autenticar pessoa autorizada | identificador, credencial protegida, MFA | usuário | definir com assessoria | máquina do usuário | política a definir | PENDENTE |
| Casos e autos | organizar trabalho jurídico | documentos e metadados do caso | partes, testemunhas e terceiros | definir por finalidade | máquina do escritório | dono define e testa eliminação | PENDENTE |
| Acervo de leis | consulta local de fonte pública | arquivos do repositório | não aplicável ao snapshot atual | licença/conteúdo a conferir | `userData` local | substituir por versão validada | LICENSE_ONLY |
| Auditoria | rastrear ações | evento mínimo, pessoa, caso e resultado | usuários e participantes | obrigação/interesse a definir | banco local | retenção a aprovar | PENDENTE |
| Diagnóstico | operar e corrigir falha | métricas técnicas minimizadas | usuário do dispositivo | definir consentimento/base | logs locais | limite curto a definir | PENDENTE |

Não gravar em logs: senha, token, chave de API, biometria, conteúdo integral
de autos, CPF, dados bancários ou trechos jurídicos desnecessários. Identidade
de empresa vem da sessão autenticada, nunca do conteúdo dos autos ou de uma
entrada do cliente.

## 3. Fluxo local e fronteiras

```text
Pessoa autenticada
  -> janela Electron
  -> serviço local / banco local
  -> pasta de casos cifrada ou protegida pelo sistema
  -> auditoria local

Programa
  -- HTTPS, somente leitura, commit/SHA fixados --> codeload.github.com
```

A ponte `window.mikeDesktop.legalKnowledge.search` só devolve trechos
relativos do snapshot e é bloqueada para origem remota, popup e shell. O
download é dado não confiável: não é executado, não recebe segredo e não pode
sair da pasta de conhecimento.

## 4. Direitos, controles e lacunas

| Risco/direito | Controle atual | Falta antes de dado real |
|---|---|---|
| acesso indevido | modo local, origem cercada, autenticação da base | matriz de papéis por caso e teste A/B completo |
| alteração/perda | snapshot por commit, escrita atômica | backup/restauração e retenção aprovados |
| eliminação | ainda não implementada para toda a base | AP-74, cópias, logs e exportações |
| exportação | nenhum export jurídico novo nesta fatia | autorização, MFA e manifesto |
| transferência internacional | nenhum provedor remoto no escopo | ROPA/RIPD por provedor no G3 |
| incidente | logs locais de erro sem segredo | plano de incidente e teste de restauração |

## 5. Aceite

O ROPA definitivo exige finalidade, base legal, controlador/operador,
suboperadores, retenção, direitos, segurança e assinatura da assessoria
competente. Até lá, o estado é `STATIC/NOT_APPROVED`; nenhum dado real deve
ser carregado e nenhum acervo sem licença verificada deve ser promovido a
fonte.
