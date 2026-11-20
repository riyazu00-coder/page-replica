import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronUp } from "lucide-react";

interface LoginDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginDropdown({ isOpen, onClose }: LoginDropdownProps) {
  const [openSection, setOpenSection] = useState<string>("internet-banking");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? "" : section));
  };

  const otherSections = [
    { id: "mobile-banking", title: "Mobile Banking", desc: "Access Axis Mobile & open 3.0" },
    { id: "cms-payment", title: "CMS and Payment Solution", desc: "Corporate collections and disbursements" },
    { id: "cards", title: "Cards", desc: "Commercial Credit and Debit Cards portal" },
    { id: "remit-money", title: "Remit Money", desc: "Outward remittance and wire transfers" },
    { id: "edge-rewards", title: "EDGE REWARDS", desc: "Redeem corporate loyalty points" },
    { id: "fastag", title: "FASTag", desc: "Fleet management & commercial tag recharge" },
  ];

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 top-full mt-2 w-[340px] sm:w-[380px] rounded-xl border border-border bg-white text-foreground shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      style={{ boxShadow: "0 20px 40px -8px rgba(0,0,0,0.22), 0 0 1px 1px rgba(0,0,0,0.06)" }}
    >
      <div className="p-4 space-y-3">
        {/* Internet Banking Section (Active by default) */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection("internet-banking")}
            className="flex w-full items-center justify-between rounded border border-[#97144d] px-3 py-2 text-left font-medium text-[#97144d] transition-colors hover:bg-[#97144d]/5"
          >
            <span className="text-[15px] font-semibold tracking-wide">Internet Banking</span>
            {openSection === "internet-banking" ? (
              <ChevronUp className="size-4 shrink-0 text-[#97144d]" />
            ) : (
              <ChevronDown className="size-4 shrink-0 text-[#97144d]" />
            )}
          </button>

          {openSection === "internet-banking" && (
            <div className="mt-3 rounded-lg bg-[#f4f6fb] p-3.5 space-y-3 border border-slate-100">
              {/* Row 1: Personal */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
                <span className="text-[14px] font-medium text-slate-800">Personal</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => e.preventDefault()}
                    className="rounded bg-[#97144d] px-3 py-1 text-xs font-semibold text-white transition-all hover:bg-[#800f40] shadow-sm"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={(e) => e.preventDefault()}
                    className="rounded border border-[#97144d] bg-white px-2.5 py-1 text-xs font-semibold text-[#97144d] transition-all hover:bg-[#97144d]/5 shadow-sm"
                  >
                    Register
                  </button>
                </div>
              </div>

              {/* Row 2: Digital Banking Consent */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
                <span className="text-[14px] font-medium text-slate-800">Digital Banking Consent</span>
                <button
                  type="button"
                  onClick={(e) => e.preventDefault()}
                  className="rounded bg-[#97144d] px-3.5 py-1 text-xs font-semibold text-white transition-all hover:bg-[#800f40] shadow-sm"
                >
                  Visit
                </button>
              </div>

              {/* Row 3: neo for corporates (NEW) -> Targets the requested page! */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 bg-rose-50/50 -mx-2 px-2 py-1 rounded">
                <div className="flex items-center gap-1.5">
                  <span className="text-[14px] font-medium italic text-slate-900 tracking-tight">
                    neo for corporates
                  </span>
                  <span className="text-[11px] font-semibold text-[#97144d] italic">New</span>
                </div>
                <Link
                  to="/neo-corporate-login"
                  onClick={onClose}
                  className="rounded bg-[#97144d] px-3.5 py-1 text-xs font-semibold text-white transition-all hover:bg-[#800f40] shadow-sm hover:shadow inline-block text-center"
                >
                  Login
                </Link>
              </div>

              {/* Row 4: IBU GIFT city retail */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
                <span className="text-[14px] font-medium text-slate-800">IBU GIFT city retail</span>
                <button
                  type="button"
                  onClick={(e) => e.preventDefault()}
                  className="rounded bg-[#97144d] px-3.5 py-1 text-xs font-semibold text-white transition-all hover:bg-[#800f40] shadow-sm"
                >
                  Login
                </button>
              </div>

              {/* Row 5: IBU GIFT city corporate */}
              <div className="flex items-center justify-between pt-0.5">
                <span className="text-[14px] font-medium text-slate-800">IBU GIFT city corporate</span>
                <Link
                  to="/neo-corporate-login"
                  onClick={onClose}
                  className="rounded bg-[#97144d] px-3.5 py-1 text-xs font-semibold text-white transition-all hover:bg-[#800f40] shadow-sm hover:shadow inline-block text-center"
                >
                  Login
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Collapsed Accordions */}
        <div className="divide-y divide-slate-100 border-t border-slate-100 pt-1">
          {otherSections.map((sec) => {
            const isSecOpen = openSection === sec.id;
            return (
              <div key={sec.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleSection(sec.id)}
                  className="flex w-full items-center justify-between py-2 text-left font-medium text-slate-800 transition-colors hover:text-[#97144d]"
                >
                  <span className="text-[14px] font-medium">{sec.title}</span>
                  {isSecOpen ? (
                    <ChevronUp className="size-4 shrink-0 text-slate-500" />
                  ) : (
                    <ChevronDown className="size-4 shrink-0 text-slate-500" />
                  )}
                </button>
                {isSecOpen && (
                  <div className="px-2 py-2 text-xs text-slate-600 bg-slate-50 rounded mb-1 flex items-center justify-between">
                    <span>{sec.desc}</span>
                    <button
                      type="button"
                      onClick={(e) => e.preventDefault()}
                      className="rounded bg-[#97144d] px-2.5 py-0.5 text-[11px] font-semibold text-white"
                    >
                      Access
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
