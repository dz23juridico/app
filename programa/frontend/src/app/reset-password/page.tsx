"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import {
    InputUI,
    PillButtonUI,
    pillButtonUIClassName,
    authGlassCardUIClassName,
    authInputUIClassName,
} from "@mike/ui";
import { SiteLogo } from "@/app/components/site-logo";
import {
    MIN_PASSWORD_LENGTH,
    isPasswordTooLong,
    maximumPasswordMessage,
    minimumPasswordMessage,
} from "@/app/components/auth/passwordPolicy";
import {
    PASSWORD_LENGTH_MESSAGE,
    authMessages,
} from "@/app/lib/authMessages";
import { getAuthSession, updateAuthPassword } from "@/app/lib/authApi";
import { FieldLabel } from "@/app/components/ui/form-field";
import { MfaVerificationPopup } from "@/app/components/popups/MfaVerificationPopup";
import {
    describeError,
    supportMailtoFor,
    type UserFacingError,
} from "@/app/lib/userFacingError";

/** The shared auth table with this screen's deltas: here every session-
 *  shaped failure is really "your reset link is no longer usable". */
const RESET_ERROR_MESSAGES = authMessages({
    validation_failed: PASSWORD_LENGTH_MESSAGE,
    invalid_request: PASSWORD_LENGTH_MESSAGE,
    otp_expired: "Este link de redefinição de senha expirou. Solicite um novo.",
    session_expired: "Este link de redefinição de senha expirou. Solicite um novo.",
    session_not_found:
        "Este link de redefinição de senha é inválido ou expirou. Solicite um novo.",
    cookie_session_required:
        "Este link de redefinição de senha é inválido ou expirou. Solicite um novo.",
    reauthentication_needed: "Entre novamente antes de alterar sua senha.",
});

function ResetPasswordContent() {
    const searchParams = useSearchParams();
    const [ready, setReady] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [sessionsRevoked, setSessionsRevoked] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [failure, setFailure] = useState<UserFacingError | null>(null);
    // The password that passed this form's checks and is waiting for the
    // authenticator. The retry sends this value, not whatever the fields
    // hold by then.
    const [passwordAwaitingMfa, setPasswordAwaitingMfa] = useState<
        string | null
    >(null);
    const preview =
        process.env.NODE_ENV !== "production"
            ? searchParams.get("preview")
            : null;
    const isVerifyingPreview = preview === "reset-verifying";
    const isUnavailablePreview = preview === "reset-unavailable";
    const displayedReady = isUnavailablePreview || ready;
    const displayedError = isUnavailablePreview
        ? "Este link de redefinição de senha é inválido ou expirou."
        : error;
    const resetUnavailable =
        displayedReady && !!displayedError && !password && !confirmPassword;
    const verticallyCentered = !displayedReady || success || resetUnavailable;

    useEffect(() => {
        if (isVerifyingPreview || isUnavailablePreview) return;

        let cancelled = false;
        void getAuthSession()
            .then((session) => {
                if (cancelled) return;
                if (!session) {
                    setError(
                        "Este link de redefinição de senha é inválido ou expirou.",
                    );
                }
                setReady(true);
            })
            .catch((caught: unknown) => {
                if (cancelled) return;
                // A 401 means the link is spent; a dropped connection does
                // not, and telling the user to request a new link then would
                // send them round a loop that cannot work.
                const described = describeError(caught, {
                    action: "verificar seu link de redefinição",
                    fallback:
                        "Este link de redefinição de senha é inválido ou expirou.",
                });
                setError(
                    described.kind === "unauthenticated" ||
                        described.kind === "not_found" ||
                        described.kind === "validation"
                        ? "Este link de redefinição de senha é inválido ou expirou."
                        : described.message,
                );
                setReady(true);
            });
        return () => {
            cancelled = true;
        };
    }, [isUnavailablePreview, isVerifyingPreview]);

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();
        setError(null);
        setFailure(null);
        if (password.length < MIN_PASSWORD_LENGTH) {
            setError(`${minimumPasswordMessage}.`);
            return;
        }
        if (isPasswordTooLong(password)) {
            setError(maximumPasswordMessage);
            return;
        }
        if (password !== confirmPassword) {
            setError("As senhas não coincidem.");
            return;
        }

        await savePassword(password);
    }

    async function savePassword(validated: string) {
        setLoading(true);
        try {
            const result = await updateAuthPassword(validated, true);
            setSessionsRevoked(result?.sessionsRevoked !== false);
            setSuccess(true);
        } catch (caught) {
            // An account with an authenticator proves it before its password
            // changes; the existing verification popup steps the session up.
            const code = (caught as { code?: unknown })?.code;
            if (code === "insufficient_aal" || code === "mfa_verification_required") {
                setPasswordAwaitingMfa(validated);
                return;
            }
            const described = describeError(caught, {
                action: "atualizar sua senha",
                codeMessages: RESET_ERROR_MESSAGES,
                fallback: "Não foi possível atualizar sua senha. Tente novamente.",
            });
            setFailure(described);
            setError(described.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className={`relative flex min-h-dvh justify-center bg-gray-50/80 px-6 ${
                verticallyCentered
                    ? "items-center py-10"
                    : "items-start pb-10 pt-32 md:pt-40"
            }`}
        >
            <div className="absolute top-4 md:top-8 left-1/2 -translate-x-1/2">
                <SiteLogo size="lg" asLink />
            </div>
            <div className="w-full max-w-md">
                <div className={authGlassCardUIClassName}>
                    {!displayedReady ? (
                        <div>
                            <Loader2 className="h-6 w-6 animate-spin text-gray-500" />
                            <h1 className="mt-4 font-serif text-2xl font-medium text-gray-950">
                                Verificando seu link de redefinição...
                            </h1>
                            <p className="mt-2 text-sm text-gray-500">
                                Isso levará apenas alguns instantes.
                            </p>
                        </div>
                    ) : success ? (
                        <div>
                            <h1 className="text-2xl font-medium font-serif text-gray-950">
                                Senha atualizada
                            </h1>
                            <p className="mt-3 text-sm leading-relaxed text-gray-600">
                                Sua senha foi alterada. Entre novamente com
                                sua nova senha.
                            </p>
                            {!sessionsRevoked && (
                                <p
                                    role="status"
                                    className="mt-3 text-sm leading-relaxed text-gray-600"
                                >
                                    Não foi possível encerrar a sessão nos seus
                                    outros dispositivos, então eles podem ainda
                                    estar conectados. Se outra pessoa puder ter
                                    acesso à conta, redefina sua senha novamente
                                    em alguns minutos.
                                </p>
                            )}
                            <Link
                                href="/login"
                                className={pillButtonUIClassName({
                                    tone: "black",
                                    size: "normal",
                                    className: "mt-6",
                                })}
                            >
                                Entrar
                            </Link>
                        </div>
                    ) : resetUnavailable ? (
                        <div>
                            <h1 className="text-2xl font-medium font-serif text-gray-950">
                                Link de redefinição indisponível
                            </h1>
                            <p className="mt-3 text-sm leading-relaxed text-gray-600">
                                {displayedError}
                            </p>
                            <Link
                                href="/forgot-password"
                                className={pillButtonUIClassName({
                                    tone: "black",
                                    size: "normal",
                                    className: "mt-6",
                                })}
                            >
                                Solicitar outro link
                            </Link>
                        </div>
                    ) : (
                        <>
                            <h1 className="text-2xl font-medium font-serif text-gray-950">
                                Escolha uma nova senha
                            </h1>
                            <p className="mt-2 text-sm text-gray-500">
                                Use pelo menos {MIN_PASSWORD_LENGTH} caracteres.
                            </p>
                            <form
                                onSubmit={handleSubmit}
                                className="mt-6 space-y-4"
                            >
                                <div>
                                    <FieldLabel htmlFor="password">
                                        Nova senha
                                    </FieldLabel>
                                    <InputUI
                                        id="password"
                                        type="password"
                                        autoComplete="new-password"
                                        value={password}
                                        onChange={(event) =>
                                            setPassword(event.target.value)
                                        }
                                        required
                                        className={`w-full ${authInputUIClassName}`}
                                    />
                                </div>
                                <div>
                                    <FieldLabel htmlFor="confirmPassword">
                                        Confirmar nova senha
                                    </FieldLabel>
                                    <InputUI
                                        id="confirmPassword"
                                        type="password"
                                        autoComplete="new-password"
                                        value={confirmPassword}
                                        onChange={(event) =>
                                            setConfirmPassword(
                                                event.target.value,
                                            )
                                        }
                                        required
                                        className={`w-full ${authInputUIClassName}`}
                                    />
                                </div>
                                {error && (
                                    <div
                                        role="alert"
                                        className="rounded bg-red-50 p-3 text-sm text-red-600"
                                    >
                                        {error}
                                        {failure?.supportable && (
                                            <a
                                                href={supportMailtoFor(
                                                    failure,
                                                    "Falha ao atualizar a senha pelo link de redefinição.",
                                                )}
                                                className="ml-2 underline underline-offset-2"
                                            >
                                                Falar com o suporte
                                            </a>
                                        )}
                                    </div>
                                )}
                                <PillButtonUI
                                    type="submit"
                                    tone="black"
                                    size="normal"
                                    disabled={
                                        loading || !password || !confirmPassword
                                    }
                                    className="w-full"
                                >
                                    {loading
                                        ? "Atualizando senha..."
                                        : "Atualizar senha"}
                                </PillButtonUI>
                            </form>
                        </>
                    )}
                </div>
            </div>
            <MfaVerificationPopup
                open={passwordAwaitingMfa !== null}
                onCancel={() => setPasswordAwaitingMfa(null)}
                onVerified={() => {
                    const validated = passwordAwaitingMfa;
                    setPasswordAwaitingMfa(null);
                    if (validated !== null) void savePassword(validated);
                }}
            />
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={null}>
            <ResetPasswordContent />
        </Suspense>
    );
}
