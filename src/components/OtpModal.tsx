import { useState, useEffect, useRef } from "react";
import { X, Smartphone } from "lucide-react";
import { validateOtp } from "@/lib/auth";

interface OtpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  phoneNumberMasked?: string;
}

export function OtpModal({
  isOpen,
  onClose,
  onSuccess,
  phoneNumberMasked = "6123",
}: OtpModalProps) {
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [timerSeconds, setTimerSeconds] = useState(106); // 1:46 minutes
  const [errorMessage, setErrorMessage] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen) {
      setDigits(["", "", "", "", "", ""]);
      setErrorMessage("");
      setTimerSeconds(106);
      return;
    }

    // Auto-focus first input on open
    const timeout = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 100);

    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDigitChange = (index: number, value: string) => {
    setErrorMessage("");
    // Allow only single numeric digit or paste of 6 digits
    const cleaned = value.replace(/\D/g, "");

    if (cleaned.length > 1) {
      // User pasted multiple digits
      const nextDigits = [...digits];
      for (let i = 0; i < 6; i++) {
        const char = cleaned[i];
        if (char !== undefined) {
          nextDigits[i] = char;
        }
      }
      setDigits(nextDigits);
      const nextIndex = Math.min(cleaned.length, 5);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    const nextDigits = [...digits];
    nextDigits[index] = cleaned;
    setDigits(nextDigits);

    if (cleaned && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const currentOtp = digits.join("");
  const isOtpComplete = currentOtp.length === 6;

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validateOtp(currentOtp)) {
      setErrorMessage("Please enter a valid 6-digit number.");
      return;
    }

    onSuccess();
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="otp-title"
    >
      <div className="relative w-full max-w-[430px] rounded-2xl bg-white p-7 sm:p-8 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-150">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          aria-label="Close"
        >
          <X className="size-5" />
        </button>

        {/* Circular Graphic with Smartphone illustration */}
        <div className="mx-auto mb-5 flex size-28 items-center justify-center rounded-full bg-[#fde9ee]/80 border border-pink-100 relative">
          <div className="relative flex items-center justify-center">
            {/* Hand & Phone SVG Illustration matching screenshot */}
            <svg
              width="68"
              height="68"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Arm & Hand */}
              <path
                d="M15 88 C 22 75, 35 62, 45 52 C 48 49, 52 50, 52 55 L 53 72 C 43 78, 30 84, 18 95 Z"
                fill="#f7b99c"
              />
              <path
                d="M48 52 C 50 49, 53 49, 55 52 C 57 55, 55 58, 52 61 Z"
                fill="#e49d7d"
              />
              {/* Smartphone Body */}
              <rect
                x="44"
                y="16"
                width="34"
                height="56"
                rx="6"
                fill="#e3186d"
                stroke="#c9105c"
                strokeWidth="1.5"
              />
              {/* Smartphone Screen */}
              <rect x="47" y="22" width="28" height="44" rx="3" fill="#ffffff" />
              {/* Home indicator bar */}
              <rect x="57" y="62" width="8" height="1.5" rx="0.75" fill="#e3186d" />
              {/* Thumb wrapping phone */}
              <path
                d="M38 52 C 42 46, 50 44, 54 48 C 55 49, 54 52, 50 54 C 44 57, 40 56, 38 52 Z"
                fill="#f7b99c"
              />
              <path
                d="M50 47 C 52 46, 55 47, 54 49 C 53 51, 51 51, 50 49 Z"
                fill="#f9d0bd"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2
          id="otp-title"
          className="text-center text-xl font-bold tracking-tight text-slate-800 sm:text-2xl"
        >
          Enter One-Time Password
        </h2>

        {/* Subtitle / Notification info */}
        <p className="mt-2 text-center text-[12px] leading-relaxed text-slate-500 px-1">
          (OTP has been sent on 21/11/2026 at 12:15 AM on your registered mobile no. ending with{" "}
          <strong className="text-slate-700 font-semibold">{phoneNumberMasked}</strong>)
        </p>

        {/* Form with 6 input boxes */}
        <form onSubmit={handleSubmit} className="mt-6">
          <div className="flex justify-center gap-2 sm:gap-2.5">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={idx === 0 ? 6 : 1}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="size-11 sm:size-12 rounded-lg bg-[#eef8f7] text-center text-xl font-bold text-slate-800 border-b-2 border-teal-500 focus:outline-none focus:ring-2 focus:ring-[#97144d]/30 focus:border-[#97144d] transition-all shadow-inner"
                aria-label={`Digit ${idx + 1}`}
              />
            ))}
          </div>

          {errorMessage && (
            <p className="mt-2 text-center text-xs text-rose-600 font-medium">
              {errorMessage}
            </p>
          )}

          {/* Countdown & Resend */}
          <div className="mt-5 flex items-center justify-between text-[11px] sm:text-xs">
            <span className="text-slate-500">
              Regenerate OTP in{" "}
              <span className="font-semibold text-slate-700">{formatTimer(timerSeconds)}</span>{" "}
              minutes.
            </span>
            <button
              type="button"
              disabled={timerSeconds > 0}
              onClick={() => {
                setTimerSeconds(106);
                setDigits(["", "", "", "", "", ""]);
                inputRefs.current[0]?.focus();
              }}
              className={`font-semibold tracking-wider uppercase transition-colors ${
                timerSeconds > 0
                  ? "text-slate-400 cursor-not-allowed"
                  : "text-[#97144d] hover:underline cursor-pointer"
              }`}
            >
              RESEND OTP
            </button>
          </div>

          {/* Submit Button */}
          <div className="mt-6 flex justify-center">
            <button
              type="submit"
              disabled={!isOtpComplete}
              className={`w-44 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm ${
                isOtpComplete
                  ? "bg-[#97144d] text-white hover:bg-[#800f40] cursor-pointer shadow-md"
                  : "bg-[#b0b3b8] text-white cursor-not-allowed opacity-90"
              }`}
            >
              Submit
            </button>
          </div>

          {/* Bottom Actions */}
          <div className="mt-6 space-y-2 text-center">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                alert("A verification call will be initiated to your registered mobile number.");
              }}
              className="text-[11px] font-semibold tracking-wider text-slate-500 hover:text-slate-800 transition-colors uppercase block w-full cursor-pointer"
            >
              CALL ON REGISTERED MOBILE NO.
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                alert("You can approve this login directly within the Neo for Corporates mobile app.");
              }}
              className="text-xs font-bold text-[#97144d] hover:underline tracking-wide uppercase block w-full cursor-pointer"
            >
              GENERATE OTP ON NEO FOR CORPORATES APP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
