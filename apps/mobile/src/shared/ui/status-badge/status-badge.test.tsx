import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react-native";
import { StatusBadge } from "./status-badge";

describe("StatusBadge", () => {
  it("shows its label", async () => {
    await render(<StatusBadge label="Disponible" tone="positive" />);

    expect(screen.getByText("Disponible")).toBeTruthy();
  });

  it("is announced to screen readers with its label", async () => {
    await render(<StatusBadge label="Loué" tone="neutral" />);

    expect(screen.getByLabelText("Loué")).toBeTruthy();
  });
});
