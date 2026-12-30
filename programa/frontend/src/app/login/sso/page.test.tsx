import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SsoLoginPage from "./page";

const { startSso, replace } = vi.hoisted(() => ({
    startSso: vi.fn(),
    replace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
    useRouter: () => ({ replace }),
}));

vi.mock("@/app/lib/authApi", () => ({ startSso }));

vi.mock("@/app/contexts/AuthContext", () => ({
    useAuth: () => ({ isAuthenticated: false, authLoading: false }),
}));

vi.mock("@/app/components/site-logo", () => ({
    SiteLogo: () => <div>Mike</div>,
}));

describe("SsoLoginPage", () => {
    beforeEach(() => {
        startSso.mockReset();
        replace.mockReset();
        startSso.mockResolvedValue({ url: "https://idp.example/saml" });
    });

    it("inicia o SSO com o e-mail corporativo", async () => {
        const user = userEvent.setup();
        render(<SsoLoginPage />);

        const button = screen.getByRole("button", { name: "Continuar" });
        expect(button).toBeDisabled();
        await user.type(
            screen.getByRole("textbox", { name: "E-mail corporativo" }),
            " Lawyer@Example.com ",
        );
        await user.click(button);

        expect(startSso).toHaveBeenCalledWith(
            "/onboarding/profile",
            "Lawyer@Example.com",
        );
        expect(
            screen.getByRole("button", { name: "Continuando…" }),
        ).toBeDisabled();
    });

    it("mostra um erro orientado e permite tentar novamente", async () => {
        startSso.mockRejectedValue({ code: "sso_domain_not_allowed" });
        const user = userEvent.setup();
        render(<SsoLoginPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail corporativo" }),
            "lawyer@other.example",
        );
        await user.click(screen.getByRole("button", { name: "Continuar" }));

        expect(screen.getByRole("alert")).toHaveTextContent(
            "O login corporativo não está disponível para este domínio de e-mail.",
        );
        expect(screen.getByRole("button", { name: "Continuar" })).toBeEnabled();
    });

    it("informa falha de conexão em vez de atribuí-la ao domínio", async () => {
        startSso.mockRejectedValue(new TypeError("Failed to fetch"));
        const user = userEvent.setup();
        render(<SsoLoginPage />);

        await user.type(
            screen.getByRole("textbox", { name: "E-mail corporativo" }),
            "lawyer@example.com",
        );
        await user.click(screen.getByRole("button", { name: "Continuar" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "O DZ23 Jurídico.IA não conseguiu alcançar o servidor. Confira sua conexão e tente novamente.",
        );
        await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
        expect(startSso).toHaveBeenCalledTimes(2);
    });
});
