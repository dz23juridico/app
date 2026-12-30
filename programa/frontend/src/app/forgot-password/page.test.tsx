import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ForgotPasswordPage from "./page";

const { requestPasswordReset } = vi.hoisted(() => ({
    requestPasswordReset: vi.fn(),
}));

vi.mock("@/app/lib/authApi", () => ({
    requestPasswordReset,
}));

vi.mock("@/app/components/site-logo", () => ({
    SiteLogo: () => <div>DZ23 Jurídico.IA</div>,
}));

describe("Página de recuperação de senha", () => {
    beforeEach(() => {
        requestPasswordReset.mockReset();
    });

    it("envia a recuperação pelo callback compartilhado", async () => {
        requestPasswordReset.mockResolvedValue(undefined);
        const user = userEvent.setup();
        render(<ForgotPasswordPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "person@example.com",
        );
        await user.click(
            screen.getByRole("button", { name: "Enviar link de redefinição" }),
        );

        expect(requestPasswordReset).toHaveBeenCalledWith("person@example.com");
        expect(
            await screen.findByRole("heading", { name: "Verifique seu e-mail" }),
        ).toBeInTheDocument();
    });

    it("usa a mesma resposta quando o endereço é recusado", async () => {
        requestPasswordReset.mockRejectedValue(
            Object.assign(new Error("User not found"), {
                status: 404,
                code: "user_not_found",
            }),
        );
        const user = userEvent.setup();
        render(<ForgotPasswordPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "unknown@example.com",
        );
        await user.click(
            screen.getByRole("button", { name: "Enviar link de redefinição" }),
        );

        expect(
            await screen.findByRole("heading", { name: "Verifique seu e-mail" }),
        ).toBeInTheDocument();
        expect(screen.getByText(/Se existir uma conta/)).toBeInTheDocument();
    });

    it("informa quando a solicitação não chega ao servidor por queda de conexão", async () => {
        requestPasswordReset.mockRejectedValue(new TypeError("Failed to fetch"));
        const user = userEvent.setup();
        render(<ForgotPasswordPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "person@example.com",
        );
        await user.click(
            screen.getByRole("button", { name: "Enviar link de redefinição" }),
        );

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "O DZ23 Jurídico.IA não conseguiu alcançar o servidor. Confira sua conexão e tente novamente.",
        );
        expect(
            screen.queryByRole("heading", { name: "Verifique seu e-mail" }),
        ).not.toBeInTheDocument();
    });

    it("não afirma que enviou o e-mail quando o limite por hora recusa", async () => {
        // Dez redefinições por hora são recusadas antes de qualquer endereço
        // ser analisado; dizer isso não revela se a conta existe — e
        // "verifique seu e-mail" prometeria uma mensagem que não foi enviada.
        requestPasswordReset.mockRejectedValue(
            Object.assign(new Error("Too many requests"), {
                status: 429,
                code: "rate_limited",
            }),
        );
        const user = userEvent.setup();
        render(<ForgotPasswordPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "person@example.com",
        );
        await user.click(
            screen.getByRole("button", { name: "Enviar link de redefinição" }),
        );

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Muitas solicitações foram feitas. Aguarde um momento e tente novamente.",
        );
        expect(
            screen.queryByRole("heading", { name: "Verifique seu e-mail" }),
        ).not.toBeInTheDocument();
    });

    it("não afirma que enviou o e-mail quando a solicitação é recusada", async () => {
        requestPasswordReset.mockRejectedValue(
            Object.assign(new Error("Forbidden"), { status: 403 }),
        );
        const user = userEvent.setup();
        render(<ForgotPasswordPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "person@example.com",
        );
        await user.click(
            screen.getByRole("button", { name: "Enviar link de redefinição" }),
        );

        expect(await screen.findByRole("alert")).toBeInTheDocument();
        expect(
            screen.queryByRole("heading", { name: "Verifique seu e-mail" }),
        ).not.toBeInTheDocument();
    });

    it("tenta novamente uma falha do servidor pelo erro na tela", async () => {
        requestPasswordReset.mockRejectedValueOnce(
            Object.assign(new Error("Internal error"), { status: 500 }),
        );
        requestPasswordReset.mockResolvedValueOnce(undefined);
        const user = userEvent.setup();
        render(<ForgotPasswordPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail" }),
            "person@example.com",
        );
        await user.click(
            screen.getByRole("button", { name: "Enviar link de redefinição" }),
        );

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Não foi possível concluir a operação agora. Tente novamente em instantes.",
        );
        await user.click(screen.getByRole("button", { name: "Tentar novamente" }));

        expect(requestPasswordReset).toHaveBeenCalledTimes(2);
        expect(
            await screen.findByRole("heading", { name: "Verifique seu e-mail" }),
        ).toBeInTheDocument();
    });
});
