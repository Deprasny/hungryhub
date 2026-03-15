import { render, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import MenuSection from "@/components/MenuSection";

function renderMenuSection() {
  const { container } = render(<MenuSection />);
  const section = container.querySelector("section")!;
  return { section };
}

describe("MenuSection", () => {
  it("renders the section heading", () => {
    const { section } = renderMenuSection();
    const scope = within(section);
    expect(scope.getByText("Featured Delicacies")).toBeInTheDocument();
    expect(scope.getByText("Our Specials")).toBeInTheDocument();
  });

  it("renders all four menu items with names and prices", () => {
    const { section } = renderMenuSection();
    const scope = within(section);

    expect(scope.getByText("Truffle Ribeye Steak")).toBeInTheDocument();
    expect(scope.getByText("$45")).toBeInTheDocument();

    expect(scope.getByText("Artisan Margherita")).toBeInTheDocument();
    expect(scope.getByText("$24")).toBeInTheDocument();

    expect(scope.getByText("Pan-Seared Scallops")).toBeInTheDocument();
    expect(scope.getByText("$32")).toBeInTheDocument();

    expect(scope.getByText("Roasted Glazed Salmon")).toBeInTheDocument();
    expect(scope.getByText("$28")).toBeInTheDocument();
  });

  it("renders tags for items that have them", () => {
    const { section } = renderMenuSection();
    const scope = within(section);
    expect(scope.getByText("Signature")).toBeInTheDocument();
    expect(scope.getByText("Popular")).toBeInTheDocument();
  });

  it("renders Add to Order buttons for each item", () => {
    const { section } = renderMenuSection();
    const scope = within(section);
    const buttons = scope.getAllByText("Add to Order");
    expect(buttons).toHaveLength(4);
  });
});
