import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Navbar from "@/components/Navbar";

function renderNavbar() {
  const { container } = render(<Navbar />);
  const nav = container.querySelector("nav")!;
  return { nav };
}

describe("Navbar", () => {
  it("renders the brand name and navigation links", () => {
    const { nav } = renderNavbar();
    const scope = within(nav);

    expect(scope.getByText(/HungryHub/)).toBeInTheDocument();
    expect(scope.getByText("Menu")).toBeInTheDocument();
    expect(scope.getByText("Story")).toBeInTheDocument();
    expect(scope.getByText("Locations")).toBeInTheDocument();
    expect(scope.getByText("Contact")).toBeInTheDocument();
  });

  it("toggles mobile menu when hamburger button is clicked", async () => {
    const user = userEvent.setup();
    const { nav } = renderNavbar();
    const scope = within(nav);

    // Mobile menu should not be visible initially
    expect(scope.queryAllByText("Menu")).toHaveLength(1);

    // Click hamburger to open mobile menu
    await user.click(scope.getByLabelText("Open menu"));

    // Mobile menu links should now be visible (desktop + mobile)
    expect(scope.getAllByText("Menu")).toHaveLength(2);

    // Click close button to hide mobile menu
    await user.click(scope.getByLabelText("Close menu"));

    // Should be back to desktop only
    expect(scope.queryAllByText("Menu")).toHaveLength(1);
  });

  it("closes mobile menu when a link is clicked", async () => {
    const user = userEvent.setup();
    const { nav } = renderNavbar();
    const scope = within(nav);

    // Open mobile menu
    await user.click(scope.getByLabelText("Open menu"));
    expect(scope.getAllByText("Story")).toHaveLength(2);

    // Click a mobile nav link (second one is mobile)
    const storyLinks = scope.getAllByText("Story");
    await user.click(storyLinks[1]);

    // Mobile menu should close
    expect(scope.queryAllByText("Story")).toHaveLength(1);
  });
});
