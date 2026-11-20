import { useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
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
  Pencil,
  Eye,
  EyeOff,
  Keyboard,
  ChevronDown,
} from "lucide-react";
import { OtpModal } from "@/components/OtpModal";
import {
  validateCorporateCredentials,
  setAuthenticatedSession,
  VALID_CREDENTIALS,
} from "@/lib/auth";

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
  const navigate = useNavigate();
  // Initialize with the permanent credentials for smooth experience, but fully validate on submit
  const [corporateId, setCorporateId] = useState(VALID_CREDENTIALS.corporateId);
  const [loginId, setLoginId] = useState(VALID_CREDENTIALS.customerId);
  const [password, setPassword] = useState(VALID_CREDENTIALS.password);
  const [isEditingIds, setIsEditingIds] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginDirectlyTo, setLoginDirectlyTo] = useState("Dashboard");
  const [authError, setAuthError] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showVirtualKeyboard, setShowVirtualKeyboard] = useState(false);

  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [highContrast, setHighContrast] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    // Strict validation: Only YAJIVD, VIJAYB, and Pavidreams@0814 are allowed!
    const isValid = validateCorporateCredentials(corporateId, loginId, password);

    if (!isValid) {
      setAuthError(
        "Invalid Corporate ID, Customer ID, or Password. Access denied for this private project."
      );
      return;
    }

    // Credentials passed -> Trigger OTP Verification Modal
    setShowOtpModal(true);
  };

  const handleOtpSuccess = () => {
    setShowOtpModal(false);
    setAuthenticatedSession(loginId.trim().toUpperCase());
    // Direct routing to the corporate dashboard
    navigate({ to: "/dashboard" });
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
              setShowInfoModal(
                "Frequently Asked Questions:\n\n• How do I get Corporate ID? Please contact your company administrator.\n• How do I reset password? Use the 'Forgot Password' or 'Forgot Corporate/Login ID' option on the login card."
              );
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
            {/* Left Column: Secured Login Box (Matches Reference Screenshot) */}
            <div className="lg:col-span-4 max-w-md w-full mx-auto lg:mx-0" id="login-box">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-7 relative overflow-hidden backdrop-blur-sm">
                {/* Title with Lock Shield */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="size-9 rounded-xl bg-rose-50 flex items-center justify-center border border-rose-100 text-[#97144d]">
                    <Lock className="size-4.5 text-[#97144d]" />
                  </div>
                  <h1 className="text-lg font-bold text-slate-800 tracking-tight">Secured Login</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Corporate ID and Login ID Summary Row / Editable Form */}
                  {!isEditingIds ? (
                    <div className="p-3 bg-slate-50 border border-slate-200/90 rounded-xl flex items-center justify-between">
                      <div className="grid grid-cols-2 gap-4 flex-1">
                        <div>
                          <span className="text-[11px] font-medium text-slate-500 block">
                            Corporate ID
                          </span>
                          <span className="text-xs font-bold text-slate-900 tracking-wide">
                            {corporateId || "YAJIVD"}
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] font-medium text-slate-500 block">
                            Login ID
                          </span>
                          <span className="text-xs font-bold text-slate-900 tracking-wide">
                            {loginId || "VIJAYB"}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsEditingIds(true)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#97144d] hover:bg-white transition-colors cursor-pointer"
                        title="Edit IDs"
                      >
                        <Pencil className="size-3.5 text-[#e3186d]" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                      <div>
                        <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                          Corporate ID
                        </label>
                        <input
                          type="text"
                          value={corporateId}
                          onChange={(e) => {
                            setCorporateId(e.target.value);
                            setAuthError("");
                          }}
                          placeholder="e.g. YAJIVD"
                          className="w-full px-3 py-1.5 text-xs rounded border border-slate-300 bg-white uppercase font-semibold"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                          Login ID
                        </label>
                        <input
                          type="text"
                          value={loginId}
                          onChange={(e) => {
                            setLoginId(e.target.value);
                            setAuthError("");
                          }}
                          placeholder="e.g. VIJAYB"
                          className="w-full px-3 py-1.5 text-xs rounded border border-slate-300 bg-white uppercase font-semibold"
                          required
                        />
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setIsEditingIds(false)}
                          className="text-xs font-bold text-[#97144d] hover:underline"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Password Input with show/hide and virtual keypad button */}
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Password
                    </label>
                    <div className="flex items-center gap-1.5">
                      <div className="relative flex-1">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            setAuthError("");
                          }}
                          placeholder="Enter Password"
                          className="w-full pl-3.5 pr-9 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#97144d]/30 focus:border-[#97144d] transition-all bg-white"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>

                      {/* Virtual Keypad Icon Button */}
                      <button
                        type="button"
                        onClick={() => setShowVirtualKeyboard((prev) => !prev)}
                        className="size-10 rounded-lg border border-slate-300 bg-slate-50 flex items-center justify-center text-[#e3186d] hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Virtual Keypad"
                      >
                        <Keyboard className="size-4 text-[#97144d]" />
                      </button>
                    </div>

                    {showVirtualKeyboard && (
                      <div className="mt-2 p-2.5 bg-slate-100 rounded-lg border border-slate-200 text-center">
                        <p className="text-[11px] text-slate-500 mb-1.5 font-medium">Virtual Keypad Active</p>
                        <div className="flex flex-wrap justify-center gap-1">
                          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "@", "#"].map((ch) => (
                            <button
                              key={ch}
                              type="button"
                              onClick={() => setPassword((prev) => prev + ch)}
                              className="size-7 rounded bg-white border border-slate-300 text-xs font-bold hover:bg-slate-50 shadow-2xs"
                            >
                              {ch}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => setPassword((prev) => prev.slice(0, -1))}
                            className="px-2 h-7 rounded bg-white border border-slate-300 text-[11px] font-semibold text-rose-600 hover:bg-rose-50"
                          >
                            Backspace
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Forgot Password Link */}
                  <div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowInfoModal(
                          "Forgot Password:\n\nPlease contact your Corporate Administrator or use the self-service reset via your registered mobile OTP."
                        );
                      }}
                      className="text-xs font-semibold text-[#97144d] hover:underline cursor-pointer"
                    >
                      Forgot Password
                    </button>
                  </div>

                  {/* Login directly to Dropdown */}
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Login directly to
                    </label>
                    <div className="relative">
                      <select
                        value={loginDirectlyTo}
                        onChange={(e) => setLoginDirectlyTo(e.target.value)}
                        className="w-full appearance-none px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white pr-9 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#97144d]/30 focus:border-[#97144d]"
                      >
                        <option value="Dashboard">Dashboard</option>
                        <option value="Payments">Payments</option>
                        <option value="Reports">Reports</option>
                      </select>
                      <ChevronDown
                        size={16}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* Error Notification if invalid credentials entered */}
                  {authError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800 flex items-start gap-2">
                      <AlertCircle className="size-4 text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Authentication Failed</strong>
                        <p className="mt-0.5 text-[11px] text-rose-700">{authError}</p>
                      </div>
                    </div>
                  )}

                  {/* Proceed to Login Button */}
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-all shadow-sm bg-[#800f40] hover:bg-[#6c0b34] text-white cursor-pointer shadow-md"
                  >
                    Proceed to Login
                  </button>

                  {/* Bottom Links: Forgot Corporate/Login ID & Unlock Account */}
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

            {/* Right Column: Hero Content, Tagline, QR Card, and Promotional Banner */}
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

              {/* Tagline & QR card */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-6 space-y-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                      Experience seamless corporate banking, anytime, anywhere.
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Smart corporate cash flow, instant multi-level approvals, and integrated bulk payments at your fingertips.
                    </p>
                  </div>

                  {/* QR download card */}
                  <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-4">
                    <div className="size-16 bg-slate-50 border border-slate-200 rounded-lg p-1 flex items-center justify-center shrink-0">
                      <QrCode className="size-14 text-slate-800" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Download neo app</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Scan with your smartphone to download neo for corporates app
                      </p>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-6 flex justify-center">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white p-4 max-w-sm w-full">
                    <div className="rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 p-6 text-center border border-rose-100">
                      <ShieldCheck className="size-12 text-[#97144d] mx-auto mb-2" />
                      <h3 className="font-bold text-slate-900 text-sm">Two-Factor Authentication Protected</h3>
                      <p className="text-xs text-slate-600 mt-1">
                        High-grade 256-bit encryption ensuring secure transactions for Yajiv Dreams Private Limited.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 4. OTP Verification Modal (Exact replica of Reference Screenshot) */}
      <OtpModal
        isOpen={showOtpModal}
        onClose={() => setShowOtpModal(false)}
        onSuccess={handleOtpSuccess}
        phoneNumberMasked="6123"
      />

      {/* Info Dialog Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3 mb-3">
              <h3 className="font-bold text-slate-800 text-sm">Information</h3>
              <button
                type="button"
                onClick={() => setShowInfoModal(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
              {showInfoModal}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowInfoModal(null)}
                className="px-4 py-1.5 bg-[#97144d] text-white text-xs font-semibold rounded hover:bg-[#800f40]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
