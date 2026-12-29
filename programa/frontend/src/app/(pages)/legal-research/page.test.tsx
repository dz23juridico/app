import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LegalResearchPage from "./page";

const bridgeWindow = window as unknown as {
    mikeDesktop?: { legalKnowledge?: { search: ReturnType<typeof vi.fn> } };
};

describe("LegalResearchPage", () => {
    beforeEach(() => {
        delete bridgeWindow.mikeDesktop;
    });

    it("explains that the local search is unavailable in a browser", async () => {
        render(<LegalResearchPage />);
        fireEvent.change(screen.getByRole("textbox"), { target: { value: "código civil" } });
        fireEvent.submit(screen.getByRole("button", { name: "Pesquisar" }).closest("form")!);

        expect(await screen.findByText("Consulta indisponível nesta origem")).toBeInTheDocument();
        expect(screen.getByText(/programa instalado em modo local/)).toBeInTheDocument();
    });

    it("renders the fail-closed state when the installed repository has no corpus", async () => {
        const search = vi.fn().mockResolvedValue({
            state: "unavailable",
            reason: "corpus_not_available",
            results: [],
        });
        bridgeWindow.mikeDesktop = { legalKnowledge: { search } };
        render(<LegalResearchPage />);
        fireEvent.change(screen.getByRole("textbox"), { target: { value: "código civil" } });
        fireEvent.submit(screen.getByRole("button", { name: "Pesquisar" }).closest("form")!);

        expect(await screen.findByText("O acervo ainda não está disponível")).toBeInTheDocument();
        expect(search).toHaveBeenCalledWith("código civil");
    });

    it("renders only the relative path and snippet returned by the local bridge", async () => {
        const search = vi.fn().mockResolvedValue({
            state: "ready",
            results: [{ path: "leis/contratos.txt", snippet: "Trecho sintético de contratos." }],
        });
        bridgeWindow.mikeDesktop = { legalKnowledge: { search } };
        render(<LegalResearchPage />);
        fireEvent.change(screen.getByRole("textbox"), { target: { value: "contratos" } });
        fireEvent.submit(screen.getByRole("button", { name: "Pesquisar" }).closest("form")!);

        expect(await screen.findByText("Trecho sintético de contratos.")).toBeInTheDocument();
        expect(screen.getByText("leis/contratos.txt")).toBeInTheDocument();
        expect(screen.queryByText(/C:\\Users\\/)).not.toBeInTheDocument();
    });
});
