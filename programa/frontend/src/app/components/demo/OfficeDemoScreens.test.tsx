import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { OfficeDemoScreens } from "./OfficeDemoScreens";

describe("OfficeDemoScreens", () => {
    it("abre a agenda com a identificação de demonstração e dados inventados", () => {
        render(<OfficeDemoScreens />);

        expect(screen.getByTestId("office-demo-screens")).toHaveAttribute("data-demo", "office");
        expect(screen.getByRole("heading", { name: "Agenda" })).toBeInTheDocument();
        expect(screen.getByText("Audiência de Lúcia Nunes")).toBeInTheDocument();
        expect(screen.getByText("dados inventados")).toBeInTheDocument();
    });

    it("alterna entre as quatro telas sem sair do componente", async () => {
        const user = userEvent.setup();
        render(<OfficeDemoScreens />);

        await user.click(screen.getByRole("tab", { name: "Publicações" }));
        expect(screen.getByRole("heading", { name: "Publicações e andamentos" })).toBeInTheDocument();
        expect(screen.getByText("Intimação para manifestação")).toBeInTheDocument();

        await user.click(screen.getByRole("tab", { name: "Clientes" }));
        expect(screen.getByRole("heading", { name: "Clientes" })).toBeInTheDocument();
        expect(screen.getByText("Helena Duarte")).toBeInTheDocument();
        expect(
            screen.getByText("A consulta de conflito precisa ser conferida pelo escritório.", {
                exact: false,
            }),
        ).toBeInTheDocument();

        await user.click(screen.getByRole("tab", { name: "Financeiro" }));
        expect(screen.getByRole("heading", { name: "Financeiro" })).toBeInTheDocument();
        expect(screen.getByText("R$ 2.400,00")).toBeInTheDocument();
        expect(screen.getByText("Honorários, 1 de 6")).toBeInTheDocument();
    });

    it("respeita a tela inicial solicitada", () => {
        render(<OfficeDemoScreens initialScreen="financeiro" />);

        expect(screen.getByRole("heading", { name: "Financeiro" })).toBeInTheDocument();
        expect(screen.getByRole("tab", { name: "Financeiro" })).toHaveAttribute("aria-selected", "true");
        expect(screen.getByRole("tab", { name: "Agenda" })).toHaveAttribute("aria-selected", "false");
    });
});
