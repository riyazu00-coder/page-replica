import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, className, to, href, ...props }: any) => (
    <a className={className} href={href || to || "#"} {...props}>
      {children}
    </a>
  ),
  useNavigate: () => vi.fn(),
  createFileRoute: () => (config: any) => config,
}));

import { DashboardPage } from "@/routes/dashboard";
import { NeoCorporateLoginPage } from "@/routes/neo-corporate-login";

describe("Mobile Responsiveness and Menu Setup", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("renders a mobile hamburger menu button on DashboardPage that toggles the mobile navigation drawer", () => {
    render(<DashboardPage />);

    // Mobile menu button should be present in the header
    const mobileMenuBtn = screen.getByRole("button", { name: /open mobile menu/i });
    expect(mobileMenuBtn).toBeInTheDocument();

    // Before clicking, the mobile drawer dialog should not be open
    expect(screen.queryByRole("dialog", { name: /mobile navigation/i })).not.toBeInTheDocument();

    // Click to open mobile navigation drawer
    fireEvent.click(mobileMenuBtn);

    // Mobile drawer dialog should now be visible
    const mobileDrawer = screen.getByRole("dialog", { name: /mobile navigation/i });
    expect(mobileDrawer).toBeInTheDocument();

    // Check that close button works
    const closeBtn = screen.getByRole("button", { name: /close mobile menu/i });
    expect(closeBtn).toBeInTheDocument();

    fireEvent.click(closeBtn);
    expect(screen.queryByRole("dialog", { name: /mobile navigation/i })).not.toBeInTheDocument();
  });

  it("provides horizontal scroll for category tabs on mobile viewports", () => {
    render(<DashboardPage />);

    const accountsTab = screen.getByRole("button", { name: /^Accounts$/i });
    const tabsContainer = accountsTab.parentElement;
    expect(tabsContainer).not.toBeNull();
    expect(tabsContainer?.className).toContain("overflow-x-auto");
  });

  it("renders mobile-responsive header on NeoCorporateLoginPage", () => {
    render(<NeoCorporateLoginPage />);

    const homeLink = screen.getByRole("link", { name: /corporate home/i });
    expect(homeLink).toBeInTheDocument();
  });
});
