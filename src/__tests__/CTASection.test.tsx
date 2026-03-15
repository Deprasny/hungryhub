import { render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import CTASection from "@/components/CTASection";

function renderCTASection() {
  const { container } = render(<CTASection />);
  const section = container.querySelector("section")!;
  return { section };
}

describe("CTASection", () => {
  it("renders heading and description", () => {
    const { section } = renderCTASection();
    const scope = within(section);
    expect(scope.getByText("Ready to treat yourself?")).toBeInTheDocument();
    expect(scope.getByText("20% off")).toBeInTheDocument();
  });

  it("renders email input and subscribe button", () => {
    const { section } = renderCTASection();
    const scope = within(section);
    expect(
      scope.getByPlaceholderText("Enter your email address")
    ).toBeInTheDocument();
    expect(scope.getByText("Subscribe")).toBeInTheDocument();
  });

  it("allows typing in the email input", async () => {
    const user = userEvent.setup();
    const { section } = renderCTASection();
    const scope = within(section);

    const input = scope.getByPlaceholderText("Enter your email address");
    await user.type(input, "test@example.com");
    expect(input).toHaveValue("test@example.com");
  });

  it("submits the form without page reload", async () => {
    const user = userEvent.setup();
    const { section } = renderCTASection();
    const scope = within(section);

    const input = scope.getByPlaceholderText("Enter your email address");
    await user.type(input, "test@example.com");

    const submitButton = scope.getByText("Subscribe");
    await user.click(submitButton);

    // Form should still be present (preventDefault works)
    expect(
      scope.getByPlaceholderText("Enter your email address")
    ).toBeInTheDocument();
  });
});
