import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LoginPage from "./page";
import { AuthApiError } from "@/app/lib/authApi";
import { GATEWAY_MISCONFIGURED_MESSAGE } from "@mike/client";

/** Also the help for people who never finished signing up. */
const WRONG_CREDENTIALS =
    "O e-mail ou a senha estão incorretos. Se ainda não terminou o cadastro, " +
    "escolha \u201cEsqueci minha senha\u201d para definir sua senha.";

const {
    login,
    signup,
    updateAuthPassword,
    startGoogleOAuth,
    refreshSession,
    retrySession,
    authState,
    replace,
    push,
    getUserProfile,
    completeUserOnboarding,
} = vi.hoisted(() => ({
    login: vi.fn(),
    signup: vi.fn(),
    updateAuthPassword: vi.fn(),
    startGoogleOAuth: vi.fn(),
    refreshSession: vi.fn(),
    retrySession: vi.fn(),
    authState: { error: null as string | null },
    replace: vi.fn(),
    push: vi.fn(),
    getUserProfile: vi.fn(),
    completeUserOnboarding: vi.fn(),
}));

vi.mock("next/navigation", () => ({
    useRouter: () => ({ replace, push }),
}));

vi.mock("@/app/lib/authApi", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/app/lib/authApi")>()),
    login,
    signup,
    startGoogleOAuth,
    updateAuthPassword,
}));

vi.mock("@/app/lib/mikeApi", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/app/lib/mikeApi")>()),
    getUserProfile,
    completeUserOnboarding,
}));

vi.mock("@/app/contexts/AuthContext", () => ({
    SESSION_TOAST_KEY: "auth-session",
    useAuth: () => ({
        isAuthenticated: false,
        authLoading: false,
        refreshSession,
        retrySession,
        authError: authState.error,
    }),
}));

vi.mock("@/app/components/site-logo", () => ({
    SiteLogo: () => <div>Mike</div>,
}));

const signInOptions = vi.hoisted(() => ({
    current: {
        options: { google: true, sso: true, setupRequired: false, signup: true },
        loaded: true,
        providersKnown: true,
    },
}));

vi.mock("@/app/hooks/useSignInOptions", () => ({
    useSignInOptions: () => signInOptions.current,
}));

describe("LoginPage", () => {
    beforeEach(() => {
        signInOptions.current = {
            options: { google: true, sso: true, setupRequired: false, signup: true },
            loaded: true,
            providersKnown: true,
        };
        authState.error = null;
        retrySession.mockReset();
        login.mockReset();
        signup.mockReset();
        updateAuthPassword.mockReset();
        startGoogleOAuth.mockReset();
        delete (window as { mikeDesktop?: unknown }).mikeDesktop;
        refreshSession.mockReset();
        refreshSession.mockResolvedValue(null);
        replace.mockReset();
        push.mockReset();
        getUserProfile
            .mockReset()
            .mockResolvedValue({ onboardingComplete: true });
        completeUserOnboarding
            .mockReset()
            .mockResolvedValue({ onboardingComplete: true });
    });

    it("allows an existing account to submit a password shorter than the new minimum", async () => {
        login.mockResolvedValue({ user: { id: "user-1" } });
        const user = userEvent.setup();
        render(<LoginPage />);

        expect(screen.getByLabelText("Senha")).not.toHaveAttribute(
            "placeholder",
        );

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "existing@example.com",
        );
        await user.type(screen.getByLabelText("Senha"), "oldpass");
        await user.click(screen.getByRole("button", { name: "Entrar" }));

        expect(login).toHaveBeenCalledWith("existing@example.com", "oldpass");
        expect(push).toHaveBeenCalledWith("/onboarding/profile");
    });

    it.each([
        [
            "a specific GoTrue code",
            Object.assign(new Error("Invalid login credentials"), {
                status: 400,
                code: "invalid_credentials",
            }),
            WRONG_CREDENTIALS,
        ],
        [
            // Must read exactly like a wrong password: anything else would
            // tell which addresses have accounts.
            "an unknown account",
            Object.assign(new Error("User not found"), {
                status: 404,
                code: "user_not_found",
            }),
            WRONG_CREDENTIALS,
        ],
        [
            "too many attempts",
            Object.assign(new Error("Request rate limit reached"), {
                status: 429,
            }),
            "Foram feitas tentativas demais. Aguarde um momento e tente novamente.",
        ],
        [
            "a dropped connection",
            new TypeError("Failed to fetch"),
            "O DZ23 Jurídico.IA não conseguiu alcançar o servidor. Confira sua conexão e tente novamente.",
        ],
    ])("explains %s instead of a generic line", async (_label, thrown, shown) => {
        login.mockRejectedValue(thrown);
        const user = userEvent.setup();
        render(<LoginPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "person@example.com",
        );
        await user.type(screen.getByLabelText("Senha"), "correct-horse");
        await user.click(screen.getByRole("button", { name: "Entrar" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(shown);
    });

    it("oferece uma nova tentativa para uma falha que pode passar na segunda tentativa", async () => {
        login.mockRejectedValueOnce(new TypeError("Failed to fetch"));
        login.mockResolvedValueOnce({ user: { id: "user-1" } });
        const user = userEvent.setup();
        render(<LoginPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "person@example.com",
        );
        await user.type(screen.getByLabelText("Senha"), "correct-horse");
        await user.click(screen.getByRole("button", { name: "Entrar" }));

        await user.click(await screen.findByRole("button", { name: "Tentar novamente" }));

        expect(login).toHaveBeenCalledTimes(2);
        expect(push).toHaveBeenCalledWith("/onboarding/profile");
    });

    it("coloca Google e SSO depois da ação principal de login", () => {
        render(<LoginPage />);

        const login = screen.getByRole("button", { name: "Entrar" });
        const google = screen.getByRole("button", {
            name: "Continuar com Google",
        });
        const sso = screen.getByRole("button", { name: "Continuar com SSO" });
        expect(
            login.compareDocumentPosition(google) &
                Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(
            google.compareDocumentPosition(sso) &
                Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
    });
    it("oferece somente os provedores configurados na instalação", () => {
        signInOptions.current = {
            options: { google: false, sso: false, setupRequired: false, signup: true },
            loaded: true,
            providersKnown: true,
        };
        render(<LoginPage />);
        expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Continuar com Google" })).toBeNull();
        expect(screen.queryByRole("button", { name: "Continuar com SSO" })).toBeNull();
    });

    it("não mostra provedores até a instalação informar quais oferece", () => {
        signInOptions.current = {
            options: { google: true, sso: true, setupRequired: false, signup: true },
            loaded: false,
            providersKnown: false,
        };
        render(<LoginPage />);
        expect(screen.queryByRole("button", { name: "Continuar com Google" })).toBeNull();
        expect(screen.queryByRole("button", { name: "Continuar com SSO" })).toBeNull();
    });

    it("mostra os provedores indicados antes da resposta da instalação", () => {
        // The server rendered the page with a provider hint: the buttons
        // are in the first paint, so the card does not grow afterwards.
        signInOptions.current = {
            options: { google: true, sso: false, setupRequired: false, signup: true },
            loaded: false,
            providersKnown: true,
        };
        render(<LoginPage />);
        expect(screen.getByRole("button", { name: "Continuar com Google" })).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Continuar com SSO" })).toBeNull();
    });

    it("envia o primeiro visitante de uma instalação nova para a configuração", () => {
        signInOptions.current = {
            options: { google: false, sso: false, setupRequired: true, signup: true },
            loaded: true,
            providersKnown: true,
        };
        render(<LoginPage />);
        expect(replace).toHaveBeenCalledWith("/setup");
    });

    it("oculta o botão de convidado fora do aplicativo de computador", async () => {
        // window.mikeDesktop only exists inside the Electron shell, and only
        // its local ("everything on this Mac") mode answers with credentials.
        // In a browser and against Mike Cloud this page must be unchanged.
        render(<LoginPage />);
        expect(
            screen.queryByRole("button", { name: "Continuar neste computador" }),
        ).toBeNull();
    });

    it("entra com as credenciais do convidado que retorna", async () => {
        (window as unknown as Record<string, unknown>).mikeDesktop = {
            guestCredentials: () =>
                Promise.resolve({
                    email: "convidado@dz23.local",
                    password: "per-install-secret",
                }),
        };
        login.mockResolvedValue({ user: { id: "guest-1" } });
        const user = userEvent.setup();
        render(<LoginPage />);

        const button = await screen.findByRole("button", {
            name: "Continuar neste computador",
        });
        await user.click(button);

        expect(login).toHaveBeenCalledWith(
            "convidado@dz23.local",
            "per-install-secret",
        );
        expect(signup).not.toHaveBeenCalled();
        // The session lives in an httpOnly cookie, so the context must re-read
        // it before the router leaves for a gated route.
        expect(refreshSession).toHaveBeenCalled();
        expect(push).toHaveBeenCalledWith("/assistant");
        expect(completeUserOnboarding).not.toHaveBeenCalled();
    });

    it("usa o cadastro na primeira vez que o convidado clica", async () => {
        (window as unknown as Record<string, unknown>).mikeDesktop = {
            guestCredentials: () =>
                Promise.resolve({
                    email: "convidado@dz23.local",
                    password: "per-install-secret",
                }),
        };
        // No such account yet: /auth/login 401s, and the local stack
        // autoconfirms the signup that follows.
        login.mockRejectedValue(
            new AuthApiError(401, "invalid_credentials", "Invalid credentials"),
        );
        getUserProfile.mockResolvedValue({ onboardingComplete: false });
        signup.mockResolvedValue({
            user: { id: "guest-1" },
            requiresEmailConfirmation: false,
        });
        const user = userEvent.setup();
        render(<LoginPage />);

        await user.click(
            await screen.findByRole("button", { name: "Continuar neste computador" }),
        );

        // Sign-up takes no password; the session it returns sets the
        // guest's, so the next click logs in with it.
        expect(signup).toHaveBeenCalledWith("convidado@dz23.local");
        expect(updateAuthPassword).toHaveBeenCalledWith("per-install-secret");
        expect(updateAuthPassword.mock.invocationCallOrder[0]).toBeGreaterThan(
            signup.mock.invocationCallOrder[0],
        );
        expect(completeUserOnboarding).toHaveBeenCalledWith();
        expect(push).toHaveBeenCalledWith("/assistant");
    });

    it("não cadastra uma conta depois de uma falha de rede", async () => {
        window.mikeDesktop = {
            guestCredentials: async () => ({
                email: "convidado@dz23.local",
                password: "secret",
            }),
        };
        login.mockRejectedValue(new TypeError("Failed to fetch"));
        render(<LoginPage />);
        await userEvent.click(
            await screen.findByRole("button", { name: "Continuar neste computador" }),
        );
        expect(signup).not.toHaveBeenCalled();
        expect(push).not.toHaveBeenCalled();
        expect(screen.getByRole("alert")).toHaveTextContent(
            "O DZ23 Jurídico.IA não conseguiu alcançar o servidor",
        );
        login.mockResolvedValueOnce({ user: { id: "guest-1" } });
        await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
        expect(login).toHaveBeenLastCalledWith("convidado@dz23.local", "secret");
        expect(signup).not.toHaveBeenCalled();
        expect(push).toHaveBeenCalledWith("/assistant");
    });
});


it("tenta restaurar a sessão sem enviar o formulário de login vazio", async () => {
    authState.error = "Não foi possível verificar sua sessão.";
    retrySession.mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValueOnce(null);
    render(<LoginPage />);
    await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("O DZ23 Jurídico.IA não conseguiu alcançar o servidor");
    await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(retrySession).toHaveBeenCalledTimes(2);
    expect(login).not.toHaveBeenCalled();
});

it("não oferece nova tentativa quando o servidor não tem uma URL de API utilizável", () => {
    authState.error = GATEWAY_MISCONFIGURED_MESSAGE;
    render(<LoginPage />);
    expect(screen.getByRole("alert")).toHaveTextContent(GATEWAY_MISCONFIGURED_MESSAGE);
    expect(screen.queryByRole("button", { name: "Tentar novamente" })).not.toBeInTheDocument();
});

it("mostra o aviso de sessão em uma janela que pode ser dispensada", async () => {
    authState.error = "Não foi possível verificar sua sessão. Tente novamente.";
    render(<LoginPage />);
    expect(screen.getByRole("alert")).toHaveTextContent(
        "Não foi possível verificar sua sessão",
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
        "Não foi possível verificar sua sessão. Tente novamente.",
    );
    await userEvent.click(
        screen.getByRole("button", { name: "Dispensar aviso" }),
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

it("mostra a falha de login antes do aviso de sessão", async () => {
    authState.error = "Não foi possível verificar sua sessão. Tente novamente.";
    login.mockRejectedValue(
        new AuthApiError(401, "invalid_credentials", "Invalid credentials"),
    );
    const user = userEvent.setup();
    render(<LoginPage />);
    await user.type(
        screen.getByRole("textbox", { name: "E-mail" }),
        "person@example.com",
    );
    await user.type(screen.getByLabelText("Senha"), "wrong-password");
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Não foi possível entrar");
    expect(alert).toHaveTextContent("O e-mail ou a senha estão incorretos.");
    expect(screen.getAllByRole("alert")).toHaveLength(1);

    // Dismissing it brings back the warning it was covering.
    await user.click(screen.getByRole("button", { name: "Dispensar aviso" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
        "Não foi possível verificar sua sessão",
    );
});
