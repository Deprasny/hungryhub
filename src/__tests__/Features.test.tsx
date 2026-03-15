import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Features from "@/components/Features";

function renderFeatures() {
  const { container } = render(<Features />);
  const section = container.querySelector("section")!;
  return { section };
}

describe("Features", () => {
  it("renders all three feature cards with titles and descriptions", () => {
    const { section } = renderFeatures();
    const scope = within(section);

    expect(scope.getByText("Fresh Ingredients")).toBeInTheDocument();
    expect(scope.getByText("Master Chefs")).toBeInTheDocument();
    expect(scope.getByText("Fast Delivery")).toBeInTheDocument();

    expect(scope.getByText(/source from local farmers/)).toBeInTheDocument();
    expect(scope.getByText(/decades of experience/)).toBeInTheDocument();
    expect(scope.getByText(/comfort of your home/)).toBeInTheDocument();
  });

  it("renders exactly three feature cards", () => {
    const { section } = renderFeatures();
    const scope = within(section);
    const titles = scope.getAllByRole("heading", { level: 3 });
    expect(titles).toHaveLength(3);
  });
});
