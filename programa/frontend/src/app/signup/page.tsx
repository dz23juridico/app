"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signup } from "@/app/lib/authApi";
import {
    InputUI,
    PillButtonUI,
    pillButtonUIClassName,
    noticeActionClassName,
    authGlassCardUIClassName,
    authInputUIClassName,
    AuthDividerUI,
} from "@mike/ui";
import Link from "next/link";
import { SiteLogo } from "@/app/components/site-logo";
import { useAuth } from "@/app/contexts/AuthContext";
import { cn } from "@/app/lib/utils";
import { WarningPopup } from "@/app/components/popups/WarningPopup";
import {
    reportFault,
    supportMailtoFor,
    type UserFacingError,
} from "@/app/lib/userFacingError";

/**
 * Shown instead of the form while this deployment cannot send confirmation
 * emails (a new Vercel deployment before its operator configures email):
 * an account created now could never be confirmed. Same sentence as the
 * API's `signup_email_not_configured` refusal.
 */
const SIGNUP_CLOSED_MESSAGE =
    "O cadastro ainda não está aberto nesta instalação do DZ23 Jurídico.IA, " +
    "porque ela não consegue enviar e-mails de confirmação. Peça ao responsável " +
    "pela instalação para configurar o e-mail ou entre se já tiver uma conta.";

/**
 * Shown when the API refuses a disposable (throwaway) address.
 * Same sentence as the API's `disposable_email` refusal.
 */
const DISPOSABLE_EMAIL_MESSAGE =
    "Endereços de e-mail temporários ou descartáveis não podem ser usados para " +
    "criar uma conta. Cadastre-se com um endereço que você manterá.";

const TOO_MANY_ATTEMPTS_MESSAGE =
    "Muitas tentativas. Aguarde um momento e tente novamente.";

const TOO_MANY_EMAILS_MESSAGE =
    "Muitos e-mails foram enviados para este endereço. Aguarde alguns minutos e tente novamente.";

/**
 * The shared auth table with this screen's deltas. Anything not listed
 * falls through to `describeError` so a 429, a 5xx, or a dropped connection
 * still says what actually happened.
 */
const SIGNUP_ERROR_MESSAGES = authMessages({
    user_already_exists: "Já existe uma conta com este e-mail. Entre em vez de criar outra.",
    validation_failed: "Confira seu endereço de e-mail e tente novamente.",
    invalid_request: "Confira seu endereço de e-mail e tente novamente.",
    over_email_send_rate_limit:
        TOO_MANY_EMAILS_MESSAGE,
    over_request_rate_limit: TOO_MANY_ATTEMPTS_MESSAGE,
    request_timeout: "A solicitação de cadastro expirou. Tente novamente.",
    signup_email_not_configured: SIGNUP_CLOSED_MESSAGE,
    signup_disabled: "Novos cadastros não estão abertos no momento.",
    email_address_invalid: "Digite um endereço de e-mail válido.",
    email_address_not_authorized:
        "O DZ23 Jurídico.IA não pode enviar e-mail para este endereço. Use outro.",
    captcha_failed: "A verificação de segurança não foi concluída. Recarregue a página e tente novamente.",
    disposable_email: DISPOSABLE_EMAIL_MESSAGE,
});

/** Classify a signup failure into text a person can act on. */
function describeSignupError(error: unknown): UserFacingError {
    const described = reportFault(error, {
        action: "criar sua conta",
        codeMessages: SIGNUP_ERROR_MESSAGES,
        fallback: "Não foi possível criar sua conta agora. Tente novamente.",
        operation: "auth.signup",
    });
    // The signup screen keeps rate-limit wording in pt-BR, including the
    // server's per-mailbox `rate_limited` response.
    return described.kind === "rate_limited"
        ? {
              ...described,
              message:
                  described.code === "rate_limited"
                      ? TOO_MANY_EMAILS_MESSAGE
                      : TOO_MANY_ATTEMPTS_MESSAGE,
          }
        : described;
}
import { authMessages } from "@/app/lib/authMessages";
import { GoogleAuthButton } from "@/app/components/auth/GoogleAuthButton";
import { useSignInOptions } from "@/app/hooks/useSignInOptions";
import { FieldLabel } from "@/app/components/ui/form-field";

/**
 * Sign-up asks for an email address only. The password is chosen on
 * /signup/password by whoever opens the confirmation link, so an account
 * can never carry a password picked by someone without the mailbox.
 */
export default function SignupPage() {
    const router = useRouter();
    const { isAuthenticated, authLoading, refreshSession } = useAuth();
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<UserFacingError | null>(null);
    // Set once sign-up hands over to the password page, so the redirect
    // for an already signed-in visitor below does not race it.
    const [settingPassword, setSettingPassword] = useState(false);
    const {
        options: signInOptions,
        loaded: signInOptionsLoaded,
        providersKnown,
    } = useSignInOptions();
    const showGoogle = providersKnown && signInOptions.google;

    // A new deployment has no accounts yet: its first account is created on
    // the setup screen, which needs no confirmation email.
    useEffect(() => {
        if (signInOptions.setupRequired) router.replace("/setup");
    }, [router, signInOptions.setupRequired]);

    useEffect(() => {
        if (!authLoading && isAuthenticated && !loading && !settingPassword) {
            router.replace("/onboarding/profile");
        }
    }, [authLoading, isAuthenticated, loading, router, settingPassword]);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const result = await signup(email.trim());

            if (!result.requiresEmailConfirmation) {
                // This deployment confirms addresses itself (local mode), so
                // there is no link to open: go straight to the password.
                setSettingPassword(true);
                await refreshSession();
                router.replace("/signup/password");
            } else {
                router.push("/signup/check-email");
            }
        } catch (caught: unknown) {
            setError(describeSignupError(caught));
        } finally {
            setLoading(false);
        }
    };

    if (signInOptionsLoaded && !signInOptions.signup) {
        return (
            <div className="relative flex min-h-dvh items-center justify-center bg-gray-50/80 px-6 py-24">
                <div className="absolute top-4 md:top-8 left-1/2 -translate-x-1/2">
                    <SiteLogo size="lg" asLink />
                </div>
                <div className="w-full max-w-md">
                    <div className={authGlassCardUIClassName}>
                        <h1 className="font-serif text-2xl font-medium text-gray-950">
                            O cadastro ainda não está aberto
                        </h1>
                        <p className="mt-3 text-sm leading-relaxed text-gray-600">
                            Esta instalação do DZ23 Jurídico.IA ainda não consegue
                            enviar e-mails de confirmação. Peça ao responsável pela
                            instalação para configurar o e-mail ou entre se já tiver
                            uma conta.
                        </p>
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
                </div>
            </div>
        );
    }

    // Default Signup Form View
    return (
        <div className="relative flex min-h-dvh items-center justify-center bg-gray-50/80 px-6 py-24">
            <div className="absolute top-4 md:top-8 left-1/2 -translate-x-1/2">
                <SiteLogo size="lg" asLink />
            </div>
            <div className="w-full max-w-md">
                <div className={cn(authGlassCardUIClassName, "mb-4")}>
                    <h2 className="text-left text-2xl font-medium font-serif text-gray-950">
                        Criar conta
                    </h2>
                    <p className="mb-6 mt-2 text-sm text-gray-500">
                        Enviaremos um link por e-mail para confirmar seu endereço
                        e escolher uma senha.
                    </p>

                    <form onSubmit={handleSignup} className="space-y-4">
                        <div>
                            <FieldLabel htmlFor="email">
                                E-mail
                            </FieldLabel>
                            <InputUI
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className={`w-full ${authInputUIClassName}`}
                            />
                        </div>

                        <div className="space-y-3 pt-2">
                            <div className="text-center text-xs text-gray-500">
                                Ao criar uma conta, você concorda com nossos{" "}
                                <Link
                                    href="https://dz23juridico.com.br/termos"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                >
                                    Termos de uso
                                </Link>{" "}
                                e{" "}
                                <Link
                                    href="https://dz23juridico.com.br/privacidade"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                >
                                    Política de privacidade
                                </Link>
                            </div>
                            <PillButtonUI
                                type="submit"
                                tone="black"
                                size="normal"
                                disabled={loading}
                                className="w-full"
                            >
                                {loading ? "Criando conta..." : "Criar conta"}
                            </PillButtonUI>
                            {showGoogle && (
                                <>
                                    <AuthDividerUI />
                                    <GoogleAuthButton
                                        onError={setError}
                                        disabled={loading}
                                        onLoadingChange={setLoading}
                                    />
                                </>
                            )}
                        </div>
                    </form>
                </div>
                <div className="text-center text-sm text-gray-500">
                    Já tem uma conta?{" "}
                    <Link
                        href="/login"
                        className="font-medium transition-colors hover:text-gray-950"
                    >
                        Entrar
                    </Link>
                </div>
            </div>
            <WarningPopup
                open={!!error}
                onClose={() => setError(null)}
                title={error?.title}
                message={error?.message}
                actions={
                    error?.supportable ? (
                        <a
                            href={supportMailtoFor(
                                error,
                                "Falha ao criar uma conta.",
                            )}
                            className={noticeActionClassName()}
                        >
                            Falar com o suporte
                        </a>
                    ) : undefined
                }
            />
        </div>
    );
}
