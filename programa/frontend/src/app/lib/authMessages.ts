/**
 * Tabela única das mensagens de falha de autenticação.
 *
 * Antes, cada tela de autenticação mantinha seu próprio mapa `código → frase`.
 * Vinte e um códigos apareciam em duas ou mais telas, e três divergiram: as
 * falhas `user_not_found`, `same_password` e `signup_disabled` tinham textos
 * diferentes dependendo do formulário que a pessoa estava usando.
 * As mensagens fazem parte da experiência do produto; por isso ficam em um
 * único lugar.
 *
 * Os códigos são do GoTrue, normalizados por
 * `backend/src/modules/auth/auth.messages.ts`, que também é responsável pela
 * mensagem recebida em `detail` por um cliente que não é navegador
 * (o suplemento do Word).
 *
 * Uma tela usa `authMessages({ ... })` quando o texto realmente precisa mudar
 * conforme o contexto — "entre novamente antes de alterar seu e-mail" não é
 * a mesma instrução que "antes de alterar sua senha" — e a substituição fica
 * ao lado da chamada para que a diferença seja visível.
 */

import {
    MAX_PASSWORD_LENGTH,
    MIN_PASSWORD_LENGTH,
} from "@/app/components/auth/passwordPolicy";

export const TOO_MANY_ATTEMPTS_MESSAGE =
    "Foram feitas tentativas demais. Aguarde um momento e tente novamente.";

const SESSION_EXPIRED_MESSAGE = "Sua sessão expirou. Entre novamente.";

const WEAK_PASSWORD_MESSAGE = `Escolha uma senha mais forte: pelo menos ${MIN_PASSWORD_LENGTH} caracteres, combinando letras, números e símbolos.`;

export const PASSWORD_LENGTH_MESSAGE = `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres e usar no máximo ${MAX_PASSWORD_LENGTH} bytes UTF-8.`;

/** Texto para um link já usado, adulterado ou expirado. */
export const LINK_SPENT_MESSAGE =
    "Este link de confirmação é inválido ou expirou. Solicite um novo.";

/** Texto compartilhado por todas as telas de MFA para um código de seis dígitos. */
const MFA_CODE_INCORRECT_MESSAGE =
    "Esse código está incorreto. Informe o código atual de seis dígitos do seu aplicativo autenticador.";
const MFA_CODE_EXPIRED_MESSAGE =
    "Esse código expirou. Informe o código atual de seis dígitos do seu aplicativo autenticador.";

export const AUTH_ERROR_MESSAGES = {
    // Credenciais
    invalid_credentials: "O e-mail ou a senha não confere.",
    // O GoTrue informa uma conta ausente como uma sessão encerrada, não como
    // "usuário inexistente"; a tela de login usa deliberadamente outro texto.
    user_not_found: SESSION_EXPIRED_MESSAGE,
    email_not_confirmed:
        "Confirme seu endereço de e-mail antes de entrar. Verifique sua caixa de entrada para encontrar o link de confirmação.",
    user_banned: "Esta conta está bloqueada. Entre em contato com o suporte para desbloqueá-la.",

    // Criação de conta
    user_already_exists:
        "Já existe uma conta com este e-mail. Entre com ela.",
    email_exists: "Já existe uma conta com este e-mail. Entre com ela.",
    signup_disabled: "A criação de novas contas não está disponível no momento.",
    email_address_invalid: "Informe um endereço de e-mail válido.",
    email_address_not_authorized:
        "O Mike não pode enviar e-mail para este endereço. Use outro.",

    // Senhas
    weak_password: WEAK_PASSWORD_MESSAGE,
    same_password: "Escolha uma senha que você ainda não tenha usado no Mike.",
    password_too_short: `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`,
    password_too_long: `A senha deve ter no máximo ${MAX_PASSWORD_LENGTH} bytes UTF-8. Caracteres acentuados e emojis podem usar mais de um byte.`,

    // Dados que este formulário pode corrigir
    validation_failed: "Algumas das informações fornecidas são inválidas.",
    invalid_request: "Algumas das informações fornecidas são inválidas.",

    // Sessões e autenticação reforçada
    session_expired: SESSION_EXPIRED_MESSAGE,
    session_not_found: SESSION_EXPIRED_MESSAGE,
    cookie_session_required: SESSION_EXPIRED_MESSAGE,
    bad_jwt: SESSION_EXPIRED_MESSAGE,
    no_authorization: SESSION_EXPIRED_MESSAGE,
    refresh_token_not_found: SESSION_EXPIRED_MESSAGE,
    refresh_token_already_used: SESSION_EXPIRED_MESSAGE,
    reauthentication_needed: "Entre novamente para fazer esta alteração.",
    reauthentication_not_valid: MFA_CODE_INCORRECT_MESSAGE,
    insufficient_aal: "Conclua a verificação em duas etapas para continuar.",

    // Aplicativos autenticadores
    mfa_verification_failed: MFA_CODE_INCORRECT_MESSAGE,
    mfa_verification_rejected:
        "Esse código foi rejeitado. Informe o código atual de seis dígitos do seu aplicativo autenticador.",
    mfa_challenge_expired: MFA_CODE_EXPIRED_MESSAGE,
    mfa_factor_not_found: "Este autenticador não está mais cadastrado.",
    mfa_ip_address_mismatch:
        "Sua rede mudou durante a verificação. Comece novamente pela página de login.",
    too_many_enrolled_mfa_factors:
        "Você já tem o número máximo de autenticadores. Remova um deles primeiro.",
    mfa_totp_enroll_not_enabled:
        "Os aplicativos autenticadores estão desativados para este espaço de trabalho.",

    // Links e códigos de uso único
    otp_expired: "Este link ou código expirou. Solicite um novo.",
    flow_state_expired: LINK_SPENT_MESSAGE,
    flow_state_not_found: LINK_SPENT_MESSAGE,
    bad_code_verifier:
        "Este link foi aberto em um navegador diferente daquele que iniciou o login. Comece novamente pela página de login.",
    bad_oauth_state:
        "Não foi possível concluir o login. Comece novamente pela página de login.",
    bad_oauth_callback:
        "Não foi possível concluir o login. Comece novamente pela página de login.",

    // Métodos de login
    email_provider_disabled:
        "O login com senha está desativado. Continue com Google ou login único.",
    provider_disabled:
        "Esse método de login está desativado para este espaço de trabalho. Use seu e-mail e sua senha.",
    oauth_provider_not_supported:
        "Esse método de login está desativado para este espaço de trabalho. Use seu e-mail e sua senha.",
    sso_disabled: "O login único não está ativado.",
    sso_domain_not_allowed:
        "O login único não está disponível para este domínio de e-mail.",
    sso_unavailable: "Não foi possível iniciar o login único para este domínio de e-mail.",
    sso_provider_not_found:
        "O login único não está configurado para este domínio de e-mail.",
    saml_provider_disabled: "O login único não está ativado para este domínio de e-mail.",

    // Limites e verificações
    over_request_rate_limit: TOO_MANY_ATTEMPTS_MESSAGE,
    over_email_send_rate_limit:
        "Foram enviados e-mails demais para este endereço. Aguarde alguns minutos e tente novamente.",
    captcha_failed:
        "A verificação de segurança não foi concluída. Recarregue a página e tente novamente.",
    request_timeout: "A solicitação atingiu o tempo limite. Tente novamente.",
} as const satisfies Record<string, string>;

export type AuthErrorCode = keyof typeof AUTH_ERROR_MESSAGES;

/**
 * A tabela compartilhada com as diferenças desta tela aplicadas. As
 * substituições são intencionalmente tipadas de forma flexível: uma tela pode
 * adicionar um código emitido apenas pela própria rota.
 */
export function authMessages(
    overrides: Readonly<Record<string, string>> = {},
): Readonly<Record<string, string>> {
    return { ...AUTH_ERROR_MESSAGES, ...overrides };
}
