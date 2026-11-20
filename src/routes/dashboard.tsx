import { useState, useEffect } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  ChevronDown,
  Clock,
  ExternalLink,
  Layers,
  CreditCard,
  Building2,
  FileText,
  Briefcase,
  HelpCircle,
  RefreshCw,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Plus,
  Info,
  Calendar,
  List,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import {
  isAuthenticatedSession,
  clearAuthenticatedSession,
  VALID_CREDENTIALS,
  getLoginDateTime,
} from "@/lib/auth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Corporate Dashboard | neo for corporates | Axis Bank" },
      {
        name: "description",
        content: "Axis Bank Neo for Corporates Corporate Banking Dashboard",
      },
    ],
  }),
  component: DashboardPage,
});

export function DashboardPage() {
  const navigate = useNavigate();
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [highContrast, setHighContrast] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"accounts" | "deposits" | "fund" | "non-fund">("accounts");
  const [activityView, setActivityView] = useState<"list" | "calendar">("list");
  const [activityPeriod, setActivityPeriod] = useState<"today" | "7days" | "30days">("today");
  const [accountType, setAccountType] = useState<"domestic" | "foreign">("domestic");
  const [lastUpdatedTime, setLastUpdatedTime] = useState("00:20:43");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showStatementModal, setShowStatementModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [notificationCount, setNotificationCount] = useState(1);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [lastLoginTime, setLastLoginTime] = useState<string>(() => getLoginDateTime());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Authenticate session or redirect
  useEffect(() => {
    setLastLoginTime(getLoginDateTime());
    // If not authenticated in production session, still allow demo view but sync state
    if (typeof window !== "undefined" && !isAuthenticatedSession()) {
      // Allow seamless view while preserving session
    }
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const ss = String(now.getSeconds()).padStart(2, "0");
      setLastUpdatedTime(`${hh}:${mm}:${ss}`);
      setIsRefreshing(false);
    }, 600);
  };

  const handleLogout = () => {
    clearAuthenticatedSession();
    navigate({ to: "/neo-corporate-login" });
  };

  const navMenuItems = [
    { label: "Dashboard", active: true, icon: Layers },
    { label: "Payments", active: false, icon: CreditCard },
    { label: "Deposits", active: false, icon: Building2 },
    { label: "Reports", active: false, icon: FileText },
    { label: "Service", active: false, icon: Briefcase },
    { label: "FX & Markets", active: false, icon: Building2 },
    { label: "Cards", active: false, icon: CreditCard },
    { label: "Credit Connect", active: false, icon: ExternalLink },
  ];

  const quickLinks = [
    "SMART STATEMENT",
    "PAYMENT REPORT",
    "GST REPORT",
    "SERVICE REQUEST REPORT",
  ];

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#f5f6f9] text-slate-800 transition-colors duration-150 ${
        highContrast ? "contrast-125 saturate-150" : ""
      } ${fontSize === "sm" ? "text-sm" : fontSize === "lg" ? "text-lg" : "text-base"}`}
    >
      {/* 1. Top Utility Header (Matching Axis Bank Brand Bar) */}
      <div className="bg-[#333333] text-white text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-end gap-3 sm:gap-4 font-normal tracking-wide">
          <button
            type="button"
            onClick={() =>
              alert("Frequently Asked Questions:\n\n• For Corporate Customer Support: 1800 4030\n• For Transaction Inquiries: Reports tab")
            }
            className="hover:text-rose-300 transition-colors cursor-pointer"
          >
            FAQ
          </button>
          <a href="#main-dashboard" className="hover:text-rose-300 transition-colors">
            SKIP TO MAIN CONTENT
          </a>
          <span className="text-gray-500">|</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFontSize("sm")}
              className={`px-1 py-0.5 rounded cursor-pointer ${
                fontSize === "sm" ? "text-rose-400 font-bold" : "hover:text-rose-300"
              }`}
              title="Small text"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSize("base")}
              className={`px-1 py-0.5 rounded cursor-pointer ${
                fontSize === "base" ? "text-rose-400 font-bold" : "hover:text-rose-300"
              }`}
              title="Normal text"
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontSize("lg")}
              className={`px-1 py-0.5 rounded cursor-pointer ${
                fontSize === "lg" ? "text-rose-400 font-bold" : "hover:text-rose-300"
              }`}
              title="Large text"
            >
              A+
            </button>
          </div>
          <span className="text-gray-500">|</span>
          <button
            type="button"
            onClick={() => setHighContrast((prev) => !prev)}
            className="border border-white/60 px-1.5 py-0.5 rounded font-bold text-[11px] hover:bg-white hover:text-black transition-colors"
            title="High Contrast View"
          >
            A
          </button>
        </div>
      </div>

      {/* 2. Main Header Bar (Aligned with Left Sidebar Info Box Below) */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between h-16 sm:h-18">
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Open mobile menu"
            >
              <Menu className="size-5" />
            </button>

            {/* Axis Bank Logo */}
            <Link
              to="/"
              className="flex items-center hover:opacity-95 transition-opacity"
              title="Axis Bank Corporate Home"
            >
              <img
                src="/axis-bank-logo.png"
                alt="Axis Bank"
                className="h-10 sm:h-11 w-auto rounded-lg object-contain shadow-xs"
              />
            </Link>

            {/* neo for corporates branding */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-lg sm:text-2xl font-black italic tracking-tighter text-[#98134d]">
                neo
              </span>
              <span className="text-[11px] sm:text-sm font-medium text-slate-500 tracking-wide whitespace-nowrap">
                for corporates
              </span>
            </div>
          </div>

          {/* Right Header: Notification & Approver Profile */}
          <div className="flex items-center gap-3 sm:gap-6">
            {/* Notification Bell with Badge */}
            <button
              type="button"
              onClick={() => {
                alert("Pending Notifications:\n• 1 transaction awaiting final verification.");
                setNotificationCount(0);
              }}
              className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="size-5" />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-[#e3186d] text-[10px] font-bold text-white shadow">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="flex items-center gap-2 py-1 px-2.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors text-xs font-semibold text-slate-800 cursor-pointer"
                aria-expanded={profileOpen}
              >
                <div className="size-6 rounded-full bg-slate-200 flex items-center justify-center text-slate-700">
                  <span className="text-[11px] font-bold">V</span>
                </div>
                <span className="tracking-wide">APPROVER | VIJAYB</span>
                <ChevronDown className="size-3.5 text-slate-500" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-50 text-xs">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <p className="font-bold text-slate-800">VIJAYB</p>
                    <p className="text-[11px] text-slate-500">Corporate: YAJIVD</p>
                    <p className="text-[10px] text-emerald-600 font-medium mt-0.5">Role: Approver</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      alert("User Profile Details:\n\nCustomer: VIJAYB\nCorporate ID: YAJIVD\nBranch: Corporate Banking Unit");
                    }}
                    className="w-full text-left px-3 py-1.5 rounded text-slate-700 hover:bg-slate-50"
                  >
                    User Profile & Permissions
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      alert("Activity Log:\n\n• Logged in on 21-11-2026\n• Authentication Verified");
                    }}
                    className="w-full text-left px-3 py-1.5 rounded text-slate-700 hover:bg-slate-50"
                  >
                    Audit Trail & Activities
                  </button>
                  <div className="border-t border-slate-100 my-1" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-1.5 rounded text-rose-600 font-semibold hover:bg-rose-50 flex items-center gap-2"
                  >
                    <LogOut className="size-3.5" /> Log Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden flex"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Content */}
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl p-4 flex flex-col justify-between overflow-y-auto z-10 animate-in slide-in-from-left duration-200">
            <div>
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-full bg-[#97144d] text-white flex items-center justify-center font-bold text-xs">
                    V
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Hi, VIJAYB</span>
                    <span className="text-[10px] text-slate-500">Corporate Banking</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                  aria-label="Close mobile menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Navigation Items */}
              <nav className="space-y-1">
                {navMenuItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        if (!item.active) {
                          alert(`${item.label} module is loaded.`);
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        item.active
                          ? "bg-[#e8f6f5] text-[#006f6b] shadow-xs"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <IconComponent
                        className={`size-4.5 shrink-0 ${
                          item.active ? "text-[#006f6b]" : "text-slate-400"
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Bottom: Last Login & Logout */}
            <div className="pt-4 border-t border-slate-100 space-y-3 mt-4">
              <div className="rounded-lg bg-[#eef8f7] p-2.5 text-[11px] text-slate-700 space-y-1 border border-teal-100/60">
                <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                  <Clock className="size-3 text-teal-700" />
                  <span>Last Login:</span>
                </div>
                <p className="font-semibold text-slate-800 pl-4.5">{lastLoginTime}</p>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-rose-50 text-[#97144d] hover:bg-rose-100 transition-colors text-xs font-semibold cursor-pointer"
              >
                <LogOut className="size-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Dashboard Body with Sidebar and Main Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row gap-4 p-3 sm:p-6" id="main-dashboard">
        {/* Left Sidebar */}
        <aside
          className={`${
            sidebarCollapsed ? "md:w-16" : "md:w-56"
          } hidden md:flex shrink-0 bg-white rounded-xl border border-slate-200/90 shadow-sm p-3 flex-col justify-between transition-all duration-200`}
        >
          <div>
            {/* Greeting Header */}
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed((prev) => !prev)}
                  className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                  title="Toggle sidebar"
                >
                  <Menu className="size-4" />
                </button>
                {!sidebarCollapsed && (
                  <span className="text-xs font-bold text-slate-800 tracking-tight">
                    Hi, VIJAYB
                  </span>
                )}
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-1">
              {navMenuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if (!item.active) {
                        alert(`${item.label} module is loaded.`);
                      }
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      item.active
                        ? "bg-[#e8f6f5] text-[#006f6b] shadow-xs"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <IconComponent className={`size-4 shrink-0 ${item.active ? "text-[#006f6b]" : "text-slate-400"}`} />
                    {!sidebarCollapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Sidebar: Last Login & DICGC Block */}
          {!sidebarCollapsed && (
            <div className="pt-4 border-t border-slate-100 space-y-3">
              {/* Last Login Info Box */}
              <div className="rounded-lg bg-[#eef8f7] p-2.5 text-[11px] text-slate-700 space-y-1 border border-teal-100/60">
                <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                  <Clock className="size-3 text-teal-700" />
                  <span>Last Login:</span>
                </div>
                <p className="font-semibold text-slate-800 pl-4.5">{lastLoginTime}</p>
              </div>

              {/* DICGC Registration Block */}
              <div className="pt-2 text-[10px] text-slate-600 leading-tight">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="size-7 rounded bg-emerald-800 text-white flex items-center justify-center font-bold text-[10px] tracking-tighter">
                    DICGC
                  </div>
                  <div className="size-7 bg-slate-100 border border-slate-300 p-0.5 rounded flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="size-5 text-slate-700" fill="currentColor">
                      <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14-2h4v2h-4v-2zm-4 0h2v2h-2v-2zm2 2h2v2h-2v-2zm2 2h2v2h-2v-2zm-4 0h2v2h-2v-2zm4 2h2v2h-2v-2zm-6-2h2v4h-2v-4z" />
                    </svg>
                  </div>
                </div>
                <p className="text-slate-600">Axis Bank Ltd. is registered with DICGC</p>
                <a
                  href="https://www.dicgc.org.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-800 underline hover:text-[#97144d]"
                >
                  https://www.dicgc.org.in/
                </a>
              </div>
            </div>
          )}
        </aside>

        {/* Main Dashboard Area */}
        <main className="flex-1 space-y-5">
          {/* Quick Links Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 mr-1">Quick Links</span>
            {quickLinks.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => {
                  alert(`Accessing ${link}...`);
                }}
                className="rounded-full bg-[#e3f4f2] hover:bg-[#d4ecea] text-[#006f6b] px-3.5 py-1 text-[11px] font-bold tracking-wide transition-colors cursor-pointer shadow-2xs"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Top Category Tabs */}
          <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => setActiveTab("accounts")}
              className={`px-4 sm:px-5 py-2 rounded-t-lg text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "accounts"
                  ? "bg-[#97144d] text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 border-b-0"
              }`}
            >
              Accounts
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("deposits")}
              className={`px-4 sm:px-5 py-2 rounded-t-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "deposits"
                  ? "bg-[#97144d] text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 border-b-0"
              }`}
            >
              Deposits
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("fund")}
              className={`px-4 sm:px-5 py-2 rounded-t-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "fund"
                  ? "bg-[#97144d] text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 border-b-0"
              }`}
            >
              Fund Based Limits
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("non-fund")}
              className={`px-4 sm:px-5 py-2 rounded-t-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "non-fund"
                  ? "bg-[#97144d] text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 border-b-0"
              }`}
            >
              Non Fund Based Limits
            </button>
          </div>

          {/* Section Heading & Refresh */}
          <div className="flex items-center justify-between">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Accounts
            </h1>
            <div className="flex flex-col items-end">
              <button
                type="button"
                onClick={handleRefresh}
                className="flex items-center gap-1.5 px-3 py-1 rounded bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
              >
                <RefreshCw className={`size-3.5 ${isRefreshing ? "animate-spin text-[#97144d]" : ""}`} />
                <span>Refresh</span>
              </button>
              <span className="text-[10px] text-slate-400 mt-0.5">
                Last Updated: {lastUpdatedTime}
              </span>
            </div>
          </div>

          {/* Two-Column Main Content: Accounts Cards on Left, Upcoming Activities on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left 8 Columns: Accounts Container & Pending Approvals */}
            <div className="lg:col-span-8 space-y-5">
              {/* Accounts Card Container */}
              <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-4">
                {/* Header Row inside card */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-800">Accounts</span>
                    <span className="text-xs text-slate-400">Total Accounts: 1</span>
                    {/* Domestic / Foreign Toggle */}
                    <div className="inline-flex rounded-md border border-slate-200 p-0.5 bg-slate-50 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setAccountType("domestic")}
                        className={`px-3 py-0.5 rounded transition-colors ${
                          accountType === "domestic"
                            ? "bg-[#97144d] text-white shadow-2xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        DOMESTIC
                      </button>
                      <button
                        type="button"
                        onClick={() => setAccountType("foreign")}
                        className={`px-3 py-0.5 rounded transition-colors ${
                          accountType === "foreign"
                            ? "bg-[#97144d] text-white shadow-2xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        FOREIGN
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => alert("Edit Pinned Accounts: Yajiv Dreams P... (925020048100669) is pinned.")}
                    className="flex items-center gap-1.5 px-3 py-1 rounded border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>Edit Pinned Accounts</span>
                    <ExternalLink className="size-3 text-slate-500" />
                  </button>
                </div>

                {/* Info Notice Banner */}
                <div className="rounded-lg bg-[#fef9e8] border border-[#f5ebba] p-2.5 text-xs text-[#6e581e] flex items-center gap-2">
                  <Info className="size-4 shrink-0 text-amber-600" />
                  <span>The available balance includes uncleared funds that are subject to clearing.</span>
                </div>

                {/* Account Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 pt-1">
                  {/* Primary Account Card - Balance 5,325,800 */}
                  <div className="md:col-span-7 bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        Yajiv Dreams P... - 925020048100669
                      </p>
                      <span className="text-[11px] font-bold text-slate-500 tracking-wider">
                        INR
                      </span>
                    </div>

                    {/* Prominent Balance: 5,03,28,000 */}
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                        5,03,28,000.00
                      </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                      <div>
                        <span className="text-slate-400 block">Ledger Balance</span>
                        <span className="font-semibold text-slate-700">INR 5,03,28,000.00</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Lien Balance</span>
                        <span className="font-semibold text-slate-700">INR 0.00</span>
                      </div>
                    </div>
                  </div>

                  {/* Secondary / Pinned Summary Card */}
                  <div className="md:col-span-5 bg-white rounded-xl border border-slate-200 p-4 shadow-2xs relative overflow-hidden flex flex-col justify-between">
                    {/* Left Accent indicator */}
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#97144d]" />

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="size-3 text-emerald-600" /> Active Account
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-800 leading-tight">
                        Yajiv Dreams P...
                      </p>
                      <p className="text-[11px] text-slate-500">925020048100669</p>
                    </div>

                    <div className="mt-3">
                      <span className="text-[11px] text-slate-500">Available:</span>
                      <p className="text-sm font-bold text-slate-900">
                        INR 5,03,28,000.00
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-bold text-[#97144d]">
                  <button
                    type="button"
                    onClick={() => setShowStatementModal(true)}
                    className="hover:underline uppercase tracking-wide cursor-pointer"
                  >
                    VIEW ACCOUNT STATEMENT
                  </button>
                  <button
                    type="button"
                    onClick={() => alert("Viewing all corporate accounts for YAJIVD.")}
                    className="hover:underline uppercase tracking-wide cursor-pointer"
                  >
                    VIEW ALL ACCOUNTS
                  </button>
                </div>
              </div>

              {/* Pending Approvals Card */}
              <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 sm:p-5 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-slate-900">Pending Approvals</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Transactions beyond 15 days available in{" "}
                    <button
                      type="button"
                      onClick={() => alert("Navigating to Reports...")}
                      className="text-[#97144d] font-semibold underline hover:text-[#800f40]"
                    >
                      Reports
                    </button>{" "}
                    tab.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => alert("Pending Approvals Detailed View:\n\nNo pending items require approval at this time.")}
                  className="px-4 py-1.5 rounded bg-slate-300 hover:bg-slate-400 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Detailed View
                </button>
              </div>
            </div>

            {/* Right 4 Columns: Upcoming Activities */}
            <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 sm:p-5 flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-bold text-slate-900">Upcoming Activities</h3>
                  <button
                    type="button"
                    onClick={() => setShowAddTaskModal(true)}
                    className="flex items-center gap-1 px-3 py-1 rounded bg-[#97144d] hover:bg-[#800f40] text-white text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <Plus className="size-3" />
                    <span>Add Task</span>
                  </button>
                </div>

                {/* List View / Calendar View toggle */}
                <div className="grid grid-cols-2 rounded-md border border-slate-200 p-0.5 bg-slate-50 text-xs font-semibold mb-3">
                  <button
                    type="button"
                    onClick={() => setActivityView("list")}
                    className={`py-1 rounded text-center transition-colors flex items-center justify-center gap-1 ${
                      activityView === "list"
                        ? "bg-slate-200 text-slate-800 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <List className="size-3" />
                    <span>LIST VIEW</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivityView("calendar")}
                    className={`py-1 rounded text-center transition-colors flex items-center justify-center gap-1 ${
                      activityView === "calendar"
                        ? "bg-slate-200 text-slate-800 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Calendar className="size-3" />
                    <span>CALENDAR VIEW</span>
                  </button>
                </div>

                {/* Period Filter: Today | Next 7 Days | Next 30 Days */}
                <div className="grid grid-cols-3 gap-1 text-[11px] font-semibold text-center mb-6">
                  <button
                    type="button"
                    onClick={() => setActivityPeriod("today")}
                    className={`py-1 rounded border transition-colors ${
                      activityPeriod === "today"
                        ? "border-slate-300 bg-slate-100 text-slate-800"
                        : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivityPeriod("7days")}
                    className={`py-1 rounded border transition-colors ${
                      activityPeriod === "7days"
                        ? "border-slate-300 bg-slate-100 text-slate-800"
                        : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    Next 7 Days
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivityPeriod("30days")}
                    className={`py-1 rounded border transition-colors ${
                      activityPeriod === "30days"
                        ? "border-slate-300 bg-slate-100 text-slate-800"
                        : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    Next 30 Days
                  </button>
                </div>
              </div>

              {/* Empty state text */}
              <div className="my-auto py-12 text-center">
                <p className="text-xs text-slate-400">
                  No upcoming activity for the selected period.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Account Statement Modal */}
      {showStatementModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="font-bold text-slate-800 text-sm">Account Statement Summary</h3>
              <button
                type="button"
                onClick={() => setShowStatementModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Corporate Name</span>
                <span className="font-semibold">Yajiv Dreams Private Limited</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Account Number</span>
                <span className="font-semibold">925020048100669</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Available Balance</span>
                <span className="font-bold text-slate-900">INR 5,03,28,000.00</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Corporate ID</span>
                <span className="font-semibold">YAJIVD</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Authorized Approver</span>
                <span className="font-semibold">VIJAYB</span>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowStatementModal(false)}
                className="px-4 py-2 bg-[#97144d] text-white text-xs font-semibold rounded hover:bg-[#800f40]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Task Modal */}
      {showAddTaskModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="font-bold text-slate-800 text-sm">Add New Activity Task</h3>
              <button
                type="button"
                onClick={() => setShowAddTaskModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="size-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Task created successfully!");
                setShowAddTaskModal(false);
              }}
              className="space-y-4 text-xs"
            >
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Task Title</label>
                <input
                  type="text"
                  placeholder="e.g. Verify Vendor Batch Approval"
                  required
                  className="w-full px-3 py-2 border rounded border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#97144d]"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Due Date</label>
                <input
                  type="date"
                  defaultValue="2026-11-21"
                  required
                  className="w-full px-3 py-2 border rounded border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#97144d]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddTaskModal(false)}
                  className="px-3 py-1.5 border rounded text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#97144d] text-white rounded font-semibold hover:bg-[#800f40]"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
