import { describe, expect, it } from "vitest";
import { validateCorporateCredentials, validateOtp } from "@/lib/auth";

describe("Corporate Authentication Logic", () => {
  it("approves exact valid credentials", () => {
    expect(
      validateCorporateCredentials("YAJIVD", "VIJAYB", "Pavidreams@0814")
    ).toBe(true);
  });

  it("approves credentials with whitespace or lowercase IDs", () => {
    expect(
      validateCorporateCredentials("  yajivd ", " vijayb  ", "Pavidreams@0814")
    ).toBe(true);
  });

  it("rejects incorrect corporate ID", () => {
    expect(
      validateCorporateCredentials("WRONGID", "VIJAYB", "Pavidreams@0814")
    ).toBe(false);
  });

  it("rejects incorrect customer ID", () => {
    expect(
      validateCorporateCredentials("YAJIVD", "WRONGUSER", "Pavidreams@0814")
    ).toBe(false);
  });

  it("rejects incorrect password", () => {
    expect(
      validateCorporateCredentials("YAJIVD", "VIJAYB", "WrongPass123")
    ).toBe(false);
  });

  it("rejects empty credentials", () => {
    expect(validateCorporateCredentials("", "", "")).toBe(false);
  });
});

describe("OTP Validation Logic", () => {
  it("accepts any 6-digit numeric string", () => {
    expect(validateOtp("123456")).toBe(true);
    expect(validateOtp("000000")).toBe(true);
    expect(validateOtp("987654")).toBe(true);
  });

  it("rejects non-6-digit or non-numeric strings", () => {
    expect(validateOtp("12345")).toBe(false);
    expect(validateOtp("1234567")).toBe(false);
    expect(validateOtp("abcdef")).toBe(false);
    expect(validateOtp("12a456")).toBe(false);
    expect(validateOtp("")).toBe(false);
  });
});
