export const MIN_PASSWORD_LENGTH = 10;

/**
 * O bcrypt aplica hash a no máximo 72 BYTES de entrada, então o GoTrue recusa
 * qualquer valor maior. São bytes, não caracteres: "é" ocupa dois, um emoji
 * ocupa quatro, e uma verificação `password.length > 72` deixa uma senha de
 * 40 caracteres passar pelo formulário apenas para a API recusá-la — uma
 * falha que a pessoa usuária não consegue explicar.
 */
export const MAX_PASSWORD_LENGTH = 72;

export const minimumPasswordMessage = `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres`;
export const maximumPasswordMessage = `A senha deve ter no máximo ${MAX_PASSWORD_LENGTH} bytes UTF-8. Caracteres acentuados e emojis podem usar mais de um byte.`;

/** O que o limite de 72 bytes realmente contabiliza. */
export function passwordByteLength(password: string): number {
    return new TextEncoder().encode(password).length;
}

export function isPasswordTooLong(password: string): boolean {
    return passwordByteLength(password) > MAX_PASSWORD_LENGTH;
}
