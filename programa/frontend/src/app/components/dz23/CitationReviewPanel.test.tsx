import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CitationReviewPanel } from "./CitationReviewPanel";

describe("CitationReviewPanel", () => {
    it("separa citações retornadas pela IA da confirmação humana", () => {
        render(<CitationReviewPanel citations={[{ id: "citation-1", chatId: "chat-1", filename: "autos.pdf", page: 4, quote: "Trecho retornado" }]} />);
        expect(screen.getByText("autos.pdf · fls. 4")).toBeInTheDocument();
        expect(screen.getByText("Retornada pela IA")).toBeInTheDocument();
        expect(screen.getByText("Trecho retornado")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /Conferir conversa/ })).toHaveAttribute("href", "/assistant/chat/chat-1");
        expect(screen.getByText(/não é prova confirmada/)).toBeInTheDocument();
    });

    it("mostra vazio, erro e permite repetir a consulta", async () => {
        const onRetry = vi.fn();
        const { rerender } = render(<CitationReviewPanel citations={[]} />);
        expect(screen.getByText("Nenhuma citação foi retornada", { exact: false })).toBeInTheDocument();
        rerender(<CitationReviewPanel citations={[]} error="Falha controlada" onRetry={onRetry} />);
        expect(screen.getByRole("alert")).toHaveTextContent("Falha controlada");
        await userEvent.click(screen.getByRole("button", { name: /Tentar carregar fontes/ }));
        expect(onRetry).toHaveBeenCalledOnce();
    });
});
