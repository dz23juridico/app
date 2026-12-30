import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SupportPage from "./page";

const { authenticatedFetch, router, auth } = vi.hoisted(() => ({
    authenticatedFetch: vi.fn(),
    router: { push: vi.fn() },
    auth: {
        user: { id: "user-1", email: "alex@example.com" },
        isAuthenticated: true,
        authLoading: false,
    },
}));

vi.mock("next/navigation", () => ({ useRouter: () => router }));

vi.mock("@/app/contexts/AuthContext", () => ({ useAuth: () => auth }));

vi.mock("@/app/lib/authEvents", () => ({ authenticatedFetch }));

async function submitFeedback() {
    const user = userEvent.setup();
    render(<SupportPage />);
    await user.type(screen.getByLabelText(/Assunto/), "Não consigo enviar");
    await user.type(screen.getByLabelText(/Mensagem/), "Falha sempre.");
    await user.click(screen.getByRole("button", { name: "Enviar" }));
    return user;
}

describe("SupportPage", () => {
    beforeEach(() => {
        authenticatedFetch.mockReset();
        router.push.mockReset();
        vi.spyOn(console, "error").mockImplementation(() => {});
    });

    it("informa que a mensagem não foi enviada e permite tentar novamente", async () => {
        authenticatedFetch
            .mockResolvedValueOnce(
                new Response(JSON.stringify({ detail: "no" }), { status: 503 }),
            )
            .mockResolvedValueOnce(new Response(null, { status: 204 }));

        const user = await submitFeedback();

        const alert = await screen.findByRole("alert");
        expect(alert).toHaveTextContent(
            "O DZ23 Jurídico.IA está temporariamente indisponível. Tente novamente em instantes.",
        );
        expect(
            screen.getByRole("link", { name: "Enviar e-mail diretamente ao suporte" }),
        ).toHaveAttribute("href", expect.stringContaining("suporte@dz23juridico.com.br"));

        // O formulário mantém o texto digitado, então Enviar repete a tentativa.
        await user.click(screen.getByRole("button", { name: "Enviar" }));

        expect(authenticatedFetch).toHaveBeenCalledTimes(2);
        expect(
            await screen.findByText("Obrigado por nos ajudar a melhorar."),
        ).toBeInTheDocument();
    });

    it("blames the connection when the request never lands", async () => {
        authenticatedFetch.mockRejectedValue(new TypeError("Failed to fetch"));

        await submitFeedback();

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "O DZ23 Jurídico.IA não conseguiu alcançar o servidor. Confira sua conexão e tente novamente.",
        );
    });
});
