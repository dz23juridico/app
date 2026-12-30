import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LegalAreasDemoScreens } from "./LegalAreasDemoScreens";

describe("LegalAreasDemoScreens", () => {
    it("mostra a área piloto com o aviso de demonstração e conteúdo fictício", () => {
        render(<LegalAreasDemoScreens />);

        expect(screen.getByRole("heading", { name: "Áreas do Direito" })).toBeInTheDocument();
        expect(screen.getByText("DEMONSTRAÇÃO · DADOS INVENTADOS")).toBeInTheDocument();
        expect(screen.getByRole("tab", { name: /Consumidor/ })).toHaveAttribute("aria-selected", "true");
        expect(screen.getByRole("heading", { name: "Consumidor e juizado" })).toBeInTheDocument();
        expect(screen.getByText("Linha do tempo da contratação")).toBeInTheDocument();
    });

    it("troca o painel para Criminal e exibe seus cuidados específicos", () => {
        render(<LegalAreasDemoScreens />);

        fireEvent.click(screen.getByRole("tab", { name: /Criminal/ }));

        expect(screen.getByRole("tab", { name: /Criminal/ })).toHaveAttribute("aria-selected", "true");
        expect(screen.getByRole("heading", { name: "Criminalista" })).toBeInTheDocument();
        expect(screen.getByText("Sigilo reforçado e acesso por perfil")).toBeInTheDocument();
        expect(screen.getByText("Nenhuma conclusão automática sobre culpa")).toBeInTheDocument();
        expect(screen.getByLabelText("Detalhes de Criminalista")).toBeInTheDocument();
    });
});
