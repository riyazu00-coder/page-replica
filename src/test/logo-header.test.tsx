import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, className, ...props }: any) => (
    <a className={className} {...props}>
      {children}
    </a>
  ),
  useNavigate: () => vi.fn(),
  createFileRoute: () => (config: any) => config,
}));

import { NeoCorporateLoginPage } from "@/routes/neo-corporate-login";
import { DashboardPage } from "@/routes/dashboard";

describe("Header Logo Rendering", () => {
  it("renders the Axis Bank logo cleanly on the login page without redundant burgundy box padding", () => {
    render(<NeoCorporateLoginPage />);

    const logo = screen.getByRole("img", { name: "Axis Bank" });
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/axis-bank-logo.png");
    // Ensure the logo image itself fills the height with rounded corners
    expect(logo.className).toContain("h-10");
    expect(logo.className).toContain("rounded-lg");

    // Parent link should not add redundant burgundy background and box padding
    const parentLink = logo.closest("a");
    expect(parentLink).not.toBeNull();
    expect(parentLink?.className).not.toContain("bg-[#98134d]");
    expect(parentLink?.className).not.toContain("px-3.5");
  });

  it("renders the Axis Bank logo cleanly on the dashboard page without redundant burgundy box padding", () => {
    render(<DashboardPage />);

    const logo = screen.getByRole("img", { name: "Axis Bank" });
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/axis-bank-logo.png");
    // Ensure the logo image itself fills the height with rounded corners
    expect(logo.className).toContain("h-10");
    expect(logo.className).toContain("rounded-lg");

    // Parent link should not add redundant burgundy background and box padding
    const parentLink = logo.closest("a");
    expect(parentLink).not.toBeNull();
    expect(parentLink?.className).not.toContain("bg-[#98134d]");
    expect(parentLink?.className).not.toContain("px-3.5");
  });
});
