import { render, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Locations from "@/components/Locations";

function renderLocations() {
  const { container } = render(<Locations />);
  const section = container.querySelector("section")!;
  return { section };
}

describe("Locations", () => {
  it("renders the section heading", () => {
    const { section } = renderLocations();
    const scope = within(section);
    expect(scope.getByText("Our Locations")).toBeInTheDocument();
    expect(scope.getByText("Find Us")).toBeInTheDocument();
  });

  it("renders all three location names", () => {
    const { section } = renderLocations();
    const scope = within(section);
    expect(scope.getByText("Downtown")).toBeInTheDocument();
    expect(scope.getByText("Midtown")).toBeInTheDocument();
    expect(scope.getByText("Brooklyn Heights")).toBeInTheDocument();
  });

  it("renders phone numbers for each location", () => {
    const { section } = renderLocations();
    const scope = within(section);
    expect(scope.getByText("+1 (555) 123-4567")).toBeInTheDocument();
    expect(scope.getByText("+1 (555) 234-5678")).toBeInTheDocument();
    expect(scope.getByText("+1 (555) 345-6789")).toBeInTheDocument();
  });
});
