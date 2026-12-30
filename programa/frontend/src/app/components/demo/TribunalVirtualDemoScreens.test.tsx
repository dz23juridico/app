import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TribunalVirtualDemoScreens } from "./TribunalVirtualDemoScreens";

describe("TribunalVirtualDemoScreens", () => {
    it("apresenta a tela de sessões com aviso de dados inventados", () => {
        render(<TribunalVirtualDemoScreens />);

        expect(screen.getByRole("heading", { name: "DZ23 Tribunal Virtual" })).toBeInTheDocument();
        expect(screen.getByText("Tribunal do Júri completo")).toBeInTheDocument();
        expect(screen.getAllByText(/Demonstração com dados inventados/i).length).toBeGreaterThanOrEqual(2);
        expect(screen.getByRole("button", { name: /Abrir a sessão/i })).toBeInTheDocument();
    });

    it("navega até jurados simulados sem apresentar voto ou tendência", async () => {
        const user = userEvent.setup();
        render(<TribunalVirtualDemoScreens />);

        await user.click(screen.getByRole("tab", { name: "Jurados simulados" }));

        expect(screen.getByRole("heading", { name: "Jurados simulados" })).toBeInTheDocument();
        expect(screen.getByText(/não conta voto, não mostra tendência/i)).toBeInTheDocument();
        expect(screen.getAllByText(/sem voto e sem previsão de resultado/i).length).toBeGreaterThan(0);
    });

    it("exige a conferência inicial antes de exibir os controles da sessão", async () => {
        const user = userEvent.setup();
        render(<TribunalVirtualDemoScreens />);

        await user.click(screen.getByRole("button", { name: /Abrir a sessão/i }));

        expect(screen.getByText("Conferi, começar a sessão")).toBeInTheDocument();
        expect(screen.queryByText("Próxima fase")).not.toBeInTheDocument();
        expect(screen.getByText("Documentos que o rito exige")).toBeInTheDocument();
    });

    it("permite pausar e retomar uma sessão simulada", async () => {
        const user = userEvent.setup();
        render(<TribunalVirtualDemoScreens />);

        await user.click(screen.getByRole("button", { name: /Abrir a sessão/i }));
        await user.click(screen.getByRole("button", { name: "Conferi, começar a sessão" }));
        await user.click(screen.getByRole("button", { name: "Pausar" }));

        expect(screen.getByText("Pausada")).toBeInTheDocument();
        expect(screen.getByText(/A sessão está pausada/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Retomar" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /Próxima fase/i })).toBeDisabled();

        await user.click(screen.getByRole("button", { name: "Retomar" }));
        expect(screen.queryByText("Pausada")).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: /Próxima fase/i })).toBeEnabled();
    });

    it("só libera a ata depois de terminar, conferir e confirmar", async () => {
        const user = userEvent.setup();
        render(<TribunalVirtualDemoScreens />);

        await user.click(screen.getByRole("button", { name: /Abrir a sessão/i }));
        await user.click(screen.getByRole("button", { name: "Conferi, começar a sessão" }));

        for (let phase = 0; phase < 6; phase += 1) {
            await user.click(screen.getByRole("button", { name: /Próxima fase/i }));
        }
        await user.click(screen.getByRole("button", { name: "Terminar as falas" }));

        expect(screen.getByText(/Conferência antes da ata/i)).toBeInTheDocument();
        expect(screen.getByRole("tab", { name: "Ata simulada" })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Conferir automaticamente" }));
        await user.click(screen.getByRole("button", { name: "Confirmar e concluir" }));

        expect(screen.getByRole("heading", { name: /Ata simulada · Tribunal do Júri/i })).toBeInTheDocument();
        expect(screen.getByText(/sem valor jurídico/i)).toBeInTheDocument();
        expect(screen.getByText(/Confirmada pelo advogado/i)).toBeInTheDocument();
    });

    it("mantém a ata indisponível quando aberta antes de concluir a sessão", async () => {
        const user = userEvent.setup();
        render(<TribunalVirtualDemoScreens />);

        await user.click(screen.getByRole("tab", { name: "Ata simulada" }));

        expect(screen.getByRole("heading", { name: "A ata ainda não está disponível" })).toBeInTheDocument();
        expect(screen.getByText(/Nenhuma ata é gerada antes disso/i)).toBeInTheDocument();
    });
});
