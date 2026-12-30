import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AuthCallbackPage from "./page";

const { exchangeAuthCode, getAuthSession, refreshSession, router, params } =
    vi.hoisted(() => ({
        exchangeAuthCode: vi.fn(),
        getAuthSession: vi.fn(),
        refreshSession: vi.fn(),
        router: { replace: vi.fn() },
        params: new URLSearchParams("code=abc123"),
    }));

vi.mock("next/navigation", () => ({
    useRouter: () => router,
    useSearchParams: () => params,
}));

vi.mock("@/app/lib/authApi", () => ({ exchangeAuthCode, getAuthSession }));

vi.mock("@/app/contexts/AuthContext", () => ({
    useAuth: () => ({ refreshSession }),
}));

vi.mock("@/app/lib/authRedirects", () => ({
    authErrorDescription: () => null,
    safeAuthNext: () => "/assistant",
}));

vi.mock("@/app/components/site-logo", () => ({
    SiteLogo: () => <div>DZ23 Jurídico.IA</div>,
}));

describe("AuthCallbackPage", () => {
    beforeEach(() => {
        exchangeAuthCode.mockReset();
        getAuthSession.mockReset();
        refreshSession.mockReset();
        refreshSession.mockResolvedValue(null);
        router.replace.mockReset();
    });

    it("informa que o link de confirmação expirou", async () => {
        exchangeAuthCode.mockRejectedValue(
            Object.assign(new Error("Flow state expired"), {
                status: 401,
                code: "flow_state_expired",
            }),
        );

        render(<AuthCallbackPage />);

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Este link de confirmação é inválido ou expirou. Solicite um novo.",
        );
    });

    it.each([
        // No sign-in in this browser: the link was opened somewhere else.
        ["pkce_code_verifier_not_found", "Authentication could not be completed."],
        // This browser holds a later one, e.g. a second sign-up made here.
        ["bad_code_verifier", "This sign-in attempt is no longer valid. Start again."],
    ])("orienta quem abriu o link em outro navegador a definir uma senha (%s)", async (code, detail) => {
        exchangeAuthCode.mockRejectedValue(
            Object.assign(new Error(detail), { status: 400, code }),
        );

        render(<AuthCallbackPage />);

        const alert = await screen.findByRole("alert");
        expect(alert).toHaveTextContent(
            "Este link foi solicitado em outro navegador ou uma solicitação mais recente foi iniciada neste navegador. " +
                "Se você estava criando sua conta, seu endereço de e-mail foi confirmado: escolha \u201cEsqueci minha senha\u201d para definir sua senha.",
        );
        expect(
            screen.getByRole("link", { name: "Esqueci minha senha" }),
        ).toHaveAttribute("href", "/forgot-password");
        expect(
            screen.getByRole("link", { name: "Voltar para o login" }),
        ).toHaveAttribute("href", "/login");
    });

    it("oferece a redefinição de senha somente quando o link não corresponde a este navegador", async () => {
        exchangeAuthCode.mockRejectedValue(
            Object.assign(new Error("Flow state expired"), {
                status: 401,
                code: "flow_state_expired",
            }),
        );

        render(<AuthCallbackPage />);

        await screen.findByRole("alert");
        expect(
            screen.queryByRole("link", { name: "Esqueci minha senha" }),
        ).not.toBeInTheDocument();
    });

    it("não orienta o usuário a solicitar outro link quando o DZ23 está indisponível", async () => {
        exchangeAuthCode.mockRejectedValue(
            Object.assign(new Error("boom"), { status: 503 }),
        );

        render(<AuthCallbackPage />);

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Não foi possível concluir a operação agora. Tente novamente em instantes.",
        );
        expect(
            screen.getByRole("link", { name: "Entrar em contato com o suporte" }),
        ).toHaveAttribute("href", expect.stringContaining("suporte@dz23juridico.com.br"));
    });
});
