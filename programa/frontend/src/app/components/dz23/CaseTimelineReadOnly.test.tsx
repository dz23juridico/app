import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CaseTimelineReadOnly } from "./CaseTimelineReadOnly";

describe("CaseTimelineReadOnly", () => {
    it("mostra eventos somente com a origem declarada", () => {
        render(<CaseTimelineReadOnly events={[{ id: "event-1", date: "2027-03-09T12:00:00Z", title: "Documento recebido", detail: "Arquivo autorizado no diretório do caso.", source: "autos.pdf · fls. 1" }, { id: "event-2", date: null, title: "Evento pendente" }]} />);
        expect(screen.getByText("09/03/2027")).toBeInTheDocument();
        expect(screen.getByText("Fonte: autos.pdf · fls. 1")).toBeInTheDocument();
        expect(screen.getByText(/Fonte ausente/)).toBeInTheDocument();
    });

    it("expõe vazio, carregamento e erro", () => {
        const { rerender } = render(<CaseTimelineReadOnly events={[]} />);
        expect(screen.getByText("Nenhum evento com fonte")).toBeInTheDocument();
        rerender(<CaseTimelineReadOnly events={[]} loading />);
        expect(screen.getByRole("status")).toBeInTheDocument();
        rerender(<CaseTimelineReadOnly events={[]} error="Falha controlada" />);
        expect(screen.getByRole("alert")).toHaveTextContent("Falha controlada");
    });
});
