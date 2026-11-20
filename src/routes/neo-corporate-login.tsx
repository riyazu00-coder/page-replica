import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Lock,
  Info,
  ChevronRight,
  Maximize2,
  X,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowLeft,
  ShieldCheck,
  QrCode,
} from "lucide-react";

export const Route = createFileRoute("/neo-corporate-login")({
  head: () => ({
    meta: [
      { title: "Secured Login | neo for corporates | Axis Bank" },
      {
        name: "description",
        content: "Experience seamless corporate banking anytime, anywhere with the neo for corporates app.",
      },
    ],
  }),
  component: NeoCorporateLoginPage,
});

function NeoCorporateLoginPage() {
  const [corporateId, setCorporateId] = useState("");
  const [loginId, setLoginId] = useState("");
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [highContrast, setHighContrast] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState<string | null>(null);
  const [verifyState, setVerifyState] = useState<"idle" | "verifying" | "verified" | "error">("idle");
  const [carouselIndex, setCarouselIndex] = useState(0);

  const isFormValid = corporateId.trim().length > 0 && loginId.trim().length > 0;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setVerifyState("verifying");
    setTimeout(() => {
      setVerifyState("verified");
    }, 1000);
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-white text-slate-800 transition-colors duration-150 ${
        highContrast ? "contrast-125 saturate-150" : ""
      } ${fontSize === "sm" ? "text-sm" : fontSize === "lg" ? "text-lg" : "text-base"}`}
    >
      {/* 1. Top Utility Header */}
      <div className="bg-[#333333] text-white text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-end gap-3 sm:gap-4 font-normal tracking-wide">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setShowInfoModal("Frequently Asked Questions:\n\n• How do I get Corporate ID? Please contact your company administrator.\n• How do I reset password? Use the 'Forgot Corporate/Login ID' option on the login card.");
            }}
            className="hover:text-rose-300 transition-colors cursor-pointer"
          >
            FAQ
          </button>
          <a href="#login-box" className="hover:text-rose-300 transition-colors">
            SKIP TO MAIN CONTENT
          </a>
          <span className="text-gray-500">|</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFontSize("sm")}
              className={`px-1 py-0.5 rounded cursor-pointer ${fontSize === "sm" ? "text-rose-400 font-bold" : "hover:text-rose-300"}`}
              title="Small text"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSize("base")}
              className={`px-1 py-0.5 rounded cursor-pointer ${fontSize === "base" ? "text-rose-400 font-bold" : "hover:text-rose-300"}`}
              title="Normal text"
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontSize("lg")}
              className={`px-1 py-0.5 rounded cursor-pointer ${fontSize === "lg" ? "text-rose-400 font-bold" : "hover:text-rose-300"}`}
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

      {/* 2. Main Branding Header Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center h-14 sm:h-16">
            {/* Axis Bank Maroon Logo Block */}
            <Link
              to="/"
              className="bg-[#97144d] h-full px-5 sm:px-8 flex items-center gap-2 text-white hover:bg-[#800f40] transition-colors"
              title="Back to Axis Bank Corporate Home"
            >
              <div className="flex items-center gap-2">
                <svg width="28" height="28" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 8 L95 88 L65 88 L50 60 L35 88 L5 88 Z" fill="white" />
                  <path d="M50 35 L68 70 L32 70 Z" fill="#97144d" />
                </svg>
                <div className="flex flex-col leading-none">
                  <span className="font-bold tracking-tight text-sm uppercase">Axis Bank</span>
                </div>
              </div>
            </Link>

            {/* neo for corporates Branding */}
            <div className="px-4 sm:px-6 flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black italic tracking-tighter text-[#97144d]">
                neo
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-500 tracking-wide">
                for corporates
              </span>
            </div>
          </div>

          <div className="pr-4 sm:pr-8">
            <Link
              to="/"
              className="text-xs font-semibold text-[#97144d] hover:underline flex items-center gap-1"
            >
              <ArrowLeft size={14} /> Back to Corporate Home
            </Link>
          </div>
        </div>
      </header>

      {/* 3. Hero & Secured Login Main Section */}
      <main className="flex-1 bg-gradient-to-br from-[#f6f7fa] via-[#eef2f7] to-[#e7ebf2] py-8 sm:py-12 px-4 sm:px-8 relative overflow-hidden">
        {/* Subtle decorative background blur & elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none bg-gradient-to-l from-[#97144d] to-transparent" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            {/* Left Column: Secured Login Box */}
            <div className="lg:col-span-4 max-w-md w-full mx-auto lg:mx-0" id="login-box">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-7 relative overflow-hidden backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="size-10 rounded-xl bg-rose-50 flex items-center justify-center border border-rose-100 text-[#97144d]">
                    <Lock className="size-5 text-[#97144d]" />
                  </div>
                  <h1 className="text-lg font-bold text-slate-800 tracking-tight">Secured Login</h1>
                </div>

                <form onSubmit={handleVerify} className="space-y-4">
                  {/* Corporate ID Input */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        Corporate ID
                        <button
                          type="button"
                          onClick={() =>
                            setShowInfoModal(
                              "Corporate ID is the unique alphanumeric identifier assigned to your company by Axis Bank."
                            )
                          }
                          className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <Info size={13} />
                        </button>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={corporateId}
                      onChange={(e) => {
                        setCorporateId(e.target.value);
                        if (verifyState !== "idle") setVerifyState("idle");
                      }}
                      placeholder="Enter Corporate ID"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#97144d]/30 focus:border-[#97144d] transition-all bg-white"
                      required
                    />
                  </div>

                  {/* Login ID Input */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        Login ID
                        <button
                          type="button"
                          onClick={() =>
                            setShowInfoModal(
                              "Login ID is your individual corporate user ID provided by your corporate administrator."
                            )
                          }
                          className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <Info size={13} />
                        </button>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={loginId}
                      onChange={(e) => {
                        setLoginId(e.target.value);
                        if (verifyState !== "idle") setVerifyState("idle");
                      }}
                      placeholder="Enter Login ID"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#97144d]/30 focus:border-[#97144d] transition-all bg-white"
                      required
                    />
                  </div>

                  {/* Verification Status Feedback */}
                  {verifyState === "verifying" && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex items-center gap-2 animate-pulse">
                      <div className="size-4 border-2 border-amber-600 border-t-transparent rounded-full animate-spin" />
                      Verifying corporate credentials securely...
                    </div>
                  )}

                  {verifyState === "verified" && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-start gap-2">
                      <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Credentials verified!</strong>
                        <p className="mt-0.5 text-[11px] text-emerald-700">
                          Corporate ID: {corporateId} | User: {loginId}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Verify Credentials Button */}
                  <button
                    type="submit"
                    disabled={!isFormValid || verifyState === "verifying"}
                    className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-all shadow-sm ${
                      isFormValid
                        ? "bg-[#97144d] text-white hover:bg-[#800f40] cursor-pointer"
                        : "bg-[#b0b3b8] text-white cursor-not-allowed opacity-90"
                    }`}
                  >
                    {verifyState === "verifying"
                      ? "Verifying..."
                      : verifyState === "verified"
                        ? "Verified ✓"
                        : "Verify Credentials"}
                  </button>

                  {/* First Time User Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowInfoModal(
                        "First time corporate user activation:\n\nPlease have your Corporate ID, temporary activation PIN, and registered mobile token ready."
                      );
                    }}
                    className="w-full py-2 px-4 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#97144d] hover:bg-rose-50/60 transition-colors cursor-pointer text-center"
                  >
                    First time user? Activate Here
                  </button>

                  {/* Forgot / Unlock Links */}
                  <div className="flex items-center justify-between pt-2 text-[11px] font-medium text-[#97144d]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowInfoModal(
                          "Forgot Corporate/Login ID:\n\nPlease contact your company's Primary Corporate Admin or dial 1860 500 4971."
                        );
                      }}
                      className="hover:underline cursor-pointer"
                    >
                      Forgot Corporate/Login ID?
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowInfoModal(
                          "Unlock Account:\n\nIf your account is locked due to multiple invalid password attempts, your Corporate Admin can unlock it instantly."
                        );
                      }}
                      className="hover:underline cursor-pointer font-semibold"
                    >
                      Unlock Account
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Column: Hero Content, Tagline, QR Card, and Businessman */}
            <div className="lg:col-span-8 flex flex-col justify-between pt-2">
              {/* Top Utility Pill */}
              <div className="flex justify-center mb-6">
                <div className="inline-flex items-center rounded-full bg-white/95 backdrop-blur border border-slate-300 shadow-sm text-xs font-medium text-slate-700 divide-x divide-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setShowInfoModal(
                        "Customer Care for Neo Corporate Banking:\n\nToll Free: 1800 4030 / 1800 8911\nEmail: corporate.banking@axisbank.com"
                      )
                    }
                    className="px-6 py-2 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Customer Care
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setShowInfoModal(
                        "Neo for Corporates FAQs:\n\n1. What is Neo for Corporates?\nIt is Axis Bank's next-generation digital corporate banking platform with integrated treasury, payments, and trade services.\n\n2. Is mobile app available?\nYes, download via the QR code below."
                      )
                    }
                    className="px-6 py-2 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    FAQ
                  </button>
                </div>
              </div>

              {/* Middle Section: Tagline & QR Card on Left + Businessman on Right */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Middle Sub-column: Tagline & QR card */}
                <div className="md:col-span-6 space-y-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800 leading-snug">
                    Experience seamless corporate banking anytime, anywhere with the{" "}
                    <span className="italic text-[#97144d] font-black">neo for corporates</span> app.
                  </h2>

                  {/* QR Card */}
                  <div className="bg-white rounded-xl p-3 sm:p-4 shadow-md border border-slate-200/90 max-w-[280px] flex items-center gap-3">
                    <div className="size-16 sm:size-18 shrink-0 bg-white rounded-lg p-1 border border-slate-200 flex items-center justify-center">
                      <img
                        src="/neo/qr-card.png"
                        alt="Download Neo App QR Code"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">
                        Download{" "}
                        <span className="text-[#97144d] italic">neo for corporates</span> mobile app now!
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowQrModal(true)}
                        className="mt-1.5 text-[10px] sm:text-[11px] font-semibold text-[#97144d] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        Enlarge QR code <Maximize2 size={10} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Sub-column: Businessman illustration & Carousel Dots */}
                <div className="md:col-span-6 flex flex-col items-center">
                  <div className="rounded-2xl overflow-hidden shadow-sm bg-transparent">
                    <img
                      src="/neo/businessman.png"
                      alt="Axis Bank Neo for Corporates Relationship Manager"
                      className="w-full max-h-[380px] object-contain object-bottom drop-shadow-md"
                    />
                  </div>

                  {/* Carousel indicator dots */}
                  <div className="py-3 flex items-center justify-center gap-2">
                    {[0, 1, 2, 3].map((dot) => (
                      <button
                        key={dot}
                        type="button"
                        onClick={() => setCarouselIndex(dot)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          carouselIndex === dot ? "w-6 bg-[#97144d]" : "w-2 bg-slate-300 hover:bg-slate-400"
                        }`}
                        aria-label={`Slide ${dot + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 4. Footer Section (Matching Image 3) */}
      <footer className="bg-white border-t border-slate-200 py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Columns: Banking Links & DICGC mark */}
            <div className="lg:col-span-5 space-y-6">
              <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-slate-700 font-medium">
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Online Security
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Customer Awareness
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Privacy Policy
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Download Forms
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Banking Ombudsman
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Terms &amp; Conditions
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Customer Care
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  ATM Branch Locator
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Disclaimer
                </a>
                <a href="#login-box" className="hover:text-[#97144d] transition-colors">
                  Developer Portal
                </a>
              </div>

              {/* DICGC Registration Statement & Mark */}
              <div className="pt-4 flex items-center gap-4">
                <img
                  src="/neo/dicgc-qr.png"
                  alt="DICGC Registration & QR"
                  className="h-14 object-contain"
                />
                <div className="text-xs text-slate-600 leading-tight">
                  <p className="font-semibold text-slate-800">Axis Bank Ltd. is registered with DICGC</p>
                  <p className="text-[11px] text-slate-500">www.dicgc.org.in</p>
                </div>
              </div>
            </div>

            {/* Right Column: 5 Promotional Banners Grid */}
            <div className="lg:col-span-7 space-y-3">
              {/* Row 1 of Banners (3 banners) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow transition-shadow bg-white flex items-center justify-center p-1">
                  <img
                    src="/neo/banner-1930.png"
                    alt="Dial 1930 for online financial fraud"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow transition-shadow bg-white flex items-center justify-center p-1">
                  <img
                    src="/neo/banner-sanchar-saathi.png"
                    alt="Sanchar Saathi Mobile App"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow transition-shadow bg-white flex items-center justify-center p-1">
                  <img
                    src="/neo/banner-cybercrime-hindi.png"
                    alt="Cybercrime 1930 Awareness in Hindi"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>
              </div>

              {/* Row 2 of Banners (2 banners) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl ml-auto">
                <div className="rounded-xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow transition-shadow bg-white flex items-center justify-center p-1">
                  <img
                    src="/neo/banner-invoicemart.png"
                    alt="Unlock smarter working capital with Invoicemart - TReDS"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow transition-shadow bg-white flex items-center justify-center p-1">
                  <img
                    src="/neo/banner-cyber-stories.png"
                    alt="Learn cyber safety through stories"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Notice */}
          <div className="pt-6 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
            Copyright Axis Bank © 2025. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modal: Enlarge QR Code */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl relative text-center animate-in fade-in zoom-in-95">
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X size={20} />
            </button>
            <div className="size-12 rounded-full bg-rose-50 text-[#97144d] flex items-center justify-center mx-auto mb-3">
              <QrCode size={24} />
            </div>
            <h3 className="text-base font-bold text-slate-800">Scan to Download</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Scan with your smartphone camera to install the{" "}
              <span className="text-[#97144d] italic font-semibold">neo for corporates</span> mobile app.
            </p>
            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-inner inline-block">
              <img src="/neo/qr-card.png" alt="Enlarged QR" className="w-48 h-48 object-contain" />
            </div>
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className="mt-5 w-full py-2 bg-[#97144d] text-white rounded-lg text-xs font-semibold hover:bg-[#800f40]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Modal: Info / Helper Dialog */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in-95">
            <button
              type="button"
              onClick={() => setShowInfoModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-3 mb-3">
              <div className="size-9 rounded-full bg-rose-50 text-[#97144d] flex items-center justify-center">
                <HelpCircle size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-800">Information</h3>
            </div>
            <div className="text-xs text-slate-600 whitespace-pre-line leading-relaxed mb-5 bg-slate-50 p-3.5 rounded-lg border border-slate-100">
              {showInfoModal}
            </div>
            <button
              type="button"
              onClick={() => setShowInfoModal(null)}
              className="w-full py-2 bg-[#97144d] text-white rounded-lg text-xs font-semibold hover:bg-[#800f40]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
