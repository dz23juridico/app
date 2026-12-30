import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InputUI } from "./InputUI";

describe("InputUI", () => {
    it("uses a 44px minimum control height", () => {
        render(<InputUI aria-label="Nome" />);

        expect(screen.getByRole("textbox", { name: "Nome" })).toHaveClass(
            "h-11",
        );
    });

    it("preserves caller classes and input semantics", () => {
        render(
            <InputUI
                aria-label="E-mail"
                className="border-blue-500"
                type="email"
            />,
        );

        const input = screen.getByRole("textbox", { name: "E-mail" });
        expect(input).toHaveClass("h-11", "border-blue-500");
        expect(input).toHaveAttribute("type", "email");
        expect(input).toHaveAttribute("data-slot", "input");
    });
});
