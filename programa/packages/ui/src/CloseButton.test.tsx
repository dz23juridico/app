import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CloseButton } from "./CloseButton";

describe("CloseButton", () => {
    it.each(["sm", "md"] as const)(
        "keeps the %s close control within the 44px target",
        (size) => {
            render(<CloseButton onClick={vi.fn()} size={size} />);

            const button = screen.getByRole("button", { name: "Close" });
            expect(button).toHaveClass("min-h-11", "min-w-11");
        },
    );

    it("preserves the compact icon appearance and accessible label", () => {
        render(
            <CloseButton
                label="Fechar painel"
                onClick={vi.fn()}
            />,
        );

        const button = screen.getByRole("button", { name: "Fechar painel" });
        expect(button).toHaveClass("h-4", "w-4", "min-h-11", "min-w-11");
        expect(button).toHaveAttribute("title", "Fechar painel");
    });
});
