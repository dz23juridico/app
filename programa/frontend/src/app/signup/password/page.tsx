"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
    MAX_PASSWORD_LENGTH,
    MIN_PASSWORD_LENGTH,
    isPasswordTooLong,
} from "@/app/components/auth/passwordPolicy";
import {
    authMessages,
} from "@/app/lib/authMessages";
import { getAuthSession, updateAuthPassword } from "@/app/lib/authApi";
import { useAuth } from "@/app/contexts/AuthContext";
import { FieldLabel } from "@/app/components/ui/form-field";
import {
    describeError,
    supportMailtoFor,
    type UserFacingError,
} from "@/app/lib/userFacingError";

const LINK_UNUSABLE =
    "Este link de confirmação é inválido ou expirou. Cadastre-se novamente para receber outro.";
const PASSWORD_LENGTH_MESSAGE_PT = `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres e usar no máximo ${MAX_PASSWORD_LENGTH} bytes em UTF-8.`;
const PASSWORD_TOO_SHORT_MESSAGE_PT = `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres`;
const PASSWORD_TOO_LONG_MESSAGE_PT =
    `A senha deve ter no máximo ${MAX_PASSWORD_LENGTH} bytes em UTF-8. Caracteres acentuados e emojis podem usar mais de um byte.`;
const WEAK_PASSWORD_MESSAGE_PT = `Escolha uma senha mais forte: pelo menos ${MIN_PASSWORD_LENGTH} caracteres, combinando letras, números e símbolos.`;

/** The shared auth table with this screen's deltas: a session-shaped
 *  failure here means the confirmation link can no longer be used. */
const SET_PASSWORD_ERROR_MESSAGES = authMessages({
    validation_failed: PASSWORD_LENGTH_MESSAGE_PT,
    invalid_request: PASSWORD_LENGTH_MESSAGE_PT,
    weak_password: WEAK_PASSWORD_MESSAGE_PT,
    otp_expired: LINK_UNUSABLE,
    session_expired: LINK_UNUSABLE,
    session_not_found: LINK_UNUSABLE,
    cookie_session_required: LINK_UNUSABLE,
});

/**
 * Where a sign-up's confirmation link lands. Sign-up takes no password, so
 * the person who opened the link from their mailbox chooses it here, signed
 * in by that link, and then continues to onboarding.
 */
export default function SignupPasswordPage() {
    const router = useRouter();
    const { refreshSession } = useAuth();
    const [ready, setReady] = useState(false);
    const [linkError, setLinkError] = useState<string | null>(null);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [failure, setFailure] = useState<UserFacingError | null>(null);

    useEffect(() => {
        let cancelled = false;
        void getAuthSession()
            .then((session) => {
                if (cancelled) return;
                if (!session) setLinkError(LINK_UNUSABLE);
                setReady(true);
            })
            .catch((caught: unknown) => {
                if (cancelled) return;
                // A 401 means the link is spent; a dropped connection does
                // not, so it keeps its own message.
                const described = describeError(caught, {
                    action: "check your confirmation link",
                    fallback: LINK_UNUSABLE,
                });
                setLinkError(
                    described.kind === "unauthenticated" ||
                        described.kind === "not_found" ||
                        described.kind === "validation"
                        ? LINK_UNUSABLE
                        : described.message,
                );
                setReady(true);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();
        setError(null);
        setFailure(null);
        if (password.length < MIN_PASSWORD_LENGTH) {
            setError(`${PASSWORD_TOO_SHORT_MESSAGE_PT}.`);
            return;
        }
        if (isPasswordTooLong(password)) {
            setError(PASSWORD_TOO_LONG_MESSAGE_PT);
            return;
        }
        if (password !== confirmPassword) {
            setError("As senhas não coincidem.");
            return;
        }

        setLoading(true);
        try {
            await updateAuthPassword(password);
            // The session still says "no password yet" until re-read, and
            // the gate would send the next page straight back here.
            await refreshSession();
            router.replace("/onboarding/profile");
        } catch (caught) {
            const described = describeError(caught, {
                action: "set your password",
                codeMessages: SET_PASSWORD_ERROR_MESSAGES,
                fallback: "Não foi possível definir sua senha. Tente novamente.",
            });
            setFailure(described);
            setError(described.message);
            setLoading(false);
        }
    }

    return (
        <div className="relative flex min-h-dvh items-center justify-center bg-gray-50/80 px-6 py-24">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 md:top-8">
                <SiteLogo size="lg" asLink />
            </div>
            <div className="w-full max-w-md">
                <div className={authGlassCardUIClassName}>
                    {!ready ? (
                        <div>
                            <Loader2 className="h-6 w-6 animate-spin text-gray-500" />
                            <h1 className="mt-4 font-serif text-2xl font-medium text-gray-950">
                                Confirmando seu e-mail...
                            </h1>
                            <p className="mt-2 text-sm text-gray-500">
                                Isso levará apenas alguns instantes.
                            </p>
                        </div>
                    ) : linkError ? (
                        <div>
                            <h1 className="font-serif text-2xl font-medium text-gray-950">
                                Link de confirmação indisponível
                            </h1>
                            <p className="mt-3 text-sm leading-relaxed text-gray-600">
                                {linkError}
                            </p>
                            <Link
                                href="/signup"
                                className={pillButtonUIClassName({
                                    tone: "black",
                                    size: "normal",
                                    className: "mt-6",
                                })}
                            >
                                Cadastrar-se novamente
                            </Link>
                        </div>
                    ) : (
                        <>
                            <h1 className="font-serif text-2xl font-medium text-gray-950">
                                Escolha uma senha
                            </h1>
                            <p className="mt-2 text-sm text-gray-500">
                                Seu e-mail foi confirmado. Use pelo menos{" "}
                                {MIN_PASSWORD_LENGTH} caracteres.
                            </p>
                            <form
                                onSubmit={handleSubmit}
                                className="mt-6 space-y-4"
                            >
                                <div>
                                    <FieldLabel htmlFor="password">
                                        Senha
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
                                        Confirme a senha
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
                                                    "Failed to set a password after confirming an email address.",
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
                                        ? "Definindo senha..."
                                        : "Definir senha"}
                                </PillButtonUI>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
