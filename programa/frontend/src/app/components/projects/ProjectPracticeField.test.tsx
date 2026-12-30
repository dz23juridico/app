import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ProjectPracticeField } from "./ProjectPracticeField";

describe("ProjectPracticeField", () => {
  it("localiza o seletor e preserva a área personalizada", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    function Harness() {
      const [value, setValue] = useState("");
      return (
        <ProjectPracticeField
          id="practice"
          value={value}
          onChange={(next) => {
            onChange(next);
            setValue(next);
          }}
        />
      );
    }

    render(<Harness />);

    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("menuitem", { name: "Nenhuma" })).toBeVisible();
    await user.click(screen.getByRole("menuitem", { name: "Outra" }));

    expect(
      screen.getByPlaceholderText("Digite a área de atuação..."),
    ).toBeVisible();
    await user.type(
      screen.getByPlaceholderText("Digite a área de atuação..."),
      "Criminal",
    );

    expect(onChange).toHaveBeenLastCalledWith("Criminal");
  });
});
