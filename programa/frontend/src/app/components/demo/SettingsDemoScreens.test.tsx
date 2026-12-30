import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SettingsDemoScreens } from "./SettingsDemoScreens";

describe("SettingsDemoScreens", () => {
    it("abre a visão de empresa com o aviso de prévia estática", () => {
        render(<SettingsDemoScreens />);

        expect(screen.getByRole("heading", { name: "Configurações e governança" })).toBeInTheDocument();
        expect(screen.getByTestId("settings-demo-empresa")).toBeInTheDocument();
        expect(within(screen.getByTestId("settings-demo-empresa")).getAllByText("Escritório demonstrativo")).toHaveLength(2);
        expect(screen.getByText(/nenhuma ação externa, persistência/i)).toBeInTheDocument();
    });

    it("troca entre empresa, permissões, integrações e auditoria", async () => {
        const user = userEvent.setup();
        render(<SettingsDemoScreens />);

        await user.click(screen.getByRole("button", { name: /Permissões/ }));
        expect(screen.getByTestId("settings-demo-permissoes")).toBeInTheDocument();
        expect(screen.getByRole("table", { name: "Papéis demonstrativos" })).toBeInTheDocument();
        expect(screen.getByText("Advogado responsável")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: /Integrações/ }));
        expect(screen.getByTestId("settings-demo-integracoes")).toBeInTheDocument();
        expect(screen.getByText("Pasta local de documentos")).toBeInTheDocument();
        expect(screen.getByText("Google Workspace")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: /Auditoria/ }));
        expect(screen.getByTestId("settings-demo-auditoria")).toBeInTheDocument();
        expect(screen.getByRole("table", { name: "Eventos de auditoria demonstrativos" })).toBeInTheDocument();
        expect(screen.getByText("Acesso à área de configurações")).toBeInTheDocument();
    });

    it("marca somente a seção ativa e mantém o conteúdo sem segredos", async () => {
        const user = userEvent.setup();
        render(<SettingsDemoScreens />);

        const empresa = screen.getByRole("button", { name: /Empresa/ });
        const auditoria = screen.getByRole("button", { name: /Auditoria/ });
        expect(empresa).toHaveAttribute("aria-current", "page");
        expect(auditoria).not.toHaveAttribute("aria-current");

        await user.click(auditoria);
        expect(auditoria).toHaveAttribute("aria-current", "page");
        expect(empresa).not.toHaveAttribute("aria-current");
        expect(screen.queryByText(/sk-[a-z0-9]+/i)).not.toBeInTheDocument();
        expect(screen.getByText(/sem exposição de segredo/i)).toBeInTheDocument();
    });
});
