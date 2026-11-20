import { describe, expect, it, vi, beforeEach } from "vitest";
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

import { formatLoginDateTime, getLoginDateTime, setAuthenticatedSession, clearAuthenticatedSession } from "@/lib/auth";
import { DashboardPage } from "@/routes/dashboard";

describe("Dynamic Last Login Date and Time", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("formats a given Date correctly into DD-MM-YYYY HH:mm:ss", () => {
    const fixedDate = new Date(2026, 10, 21, 14, 35, 20); // 21 Nov 2026 14:35:20
    expect(formatLoginDateTime(fixedDate)).toBe("21-11-2026 14:35:20");
  });

  it("retrieves the formatted login date & time from session if logged in", () => {
    // Set a known session time
    const fixedIso = "2026-11-21T02:15:30.000Z";
    sessionStorage.setItem(
      "axis_neo_corporate_auth_token",
      JSON.stringify({
        authenticated: true,
        user: "VIJAYB",
        corporateId: "YAJIVD",
        loginTime: fixedIso,
      })
    );

    const expected = formatLoginDateTime(new Date(fixedIso));
    expect(getLoginDateTime()).toBe(expected);
  });

  it("renders dynamic login date & time on DashboardPage matching DD-MM-YYYY HH:mm:ss", () => {
    const fixedIso = "2026-11-21T03:45:12.000Z";
    sessionStorage.setItem(
      "axis_neo_corporate_auth_token",
      JSON.stringify({
        authenticated: true,
        user: "VIJAYB",
        corporateId: "YAJIVD",
        loginTime: fixedIso,
      })
    );
    const expected = formatLoginDateTime(new Date(fixedIso));

    render(<DashboardPage />);

    expect(screen.getByText("Last Login:")).toBeInTheDocument();
    // The timestamp element should display the dynamic session time, NOT hardcoded '21-11-2026 00:19:45'
    expect(screen.getByText(expected)).toBeInTheDocument();
    expect(screen.queryByText("21-11-2026 00:19:45")).not.toBeInTheDocument();
  });
});
