import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { OtpModal } from "@/components/OtpModal";

describe("OTP Modal Component", () => {
  it("renders when isOpen is true", () => {
    const handleClose = vi.fn();
    const handleSuccess = vi.fn();

    render(
      <OtpModal
        isOpen={true}
        onClose={handleClose}
        onSuccess={handleSuccess}
        phoneNumberMasked="6123"
      />
    );

    expect(screen.getByText("Enter One-Time Password")).toBeInTheDocument();
    expect(screen.getByText(/ending with/)).toBeInTheDocument();
    expect(screen.getByText("6123")).toBeInTheDocument();
  });

  it("calls onSuccess when 6 digits are typed and submit is clicked", async () => {
    const handleClose = vi.fn();
    const handleSuccess = vi.fn();

    render(
      <OtpModal
        isOpen={true}
        onClose={handleClose}
        onSuccess={handleSuccess}
        phoneNumberMasked="6123"
      />
    );

    const inputs = screen.getAllByRole("textbox");
    expect(inputs).toHaveLength(6);

    // Type 6 digits
    fireEvent.change(inputs[0]!, { target: { value: "1" } });
    fireEvent.change(inputs[1]!, { target: { value: "2" } });
    fireEvent.change(inputs[2]!, { target: { value: "3" } });
    fireEvent.change(inputs[3]!, { target: { value: "4" } });
    fireEvent.change(inputs[4]!, { target: { value: "5" } });
    fireEvent.change(inputs[5]!, { target: { value: "6" } });

    const submitBtn = screen.getByRole("button", { name: "Submit" });
    expect(submitBtn).not.toBeDisabled();

    fireEvent.click(submitBtn);

    expect(handleSuccess).toHaveBeenCalledTimes(1);
  });

  it("keeps submit button disabled if fewer than 6 digits are typed", () => {
    const handleClose = vi.fn();
    const handleSuccess = vi.fn();

    render(
      <OtpModal
        isOpen={true}
        onClose={handleClose}
        onSuccess={handleSuccess}
        phoneNumberMasked="6123"
      />
    );

    const inputs = screen.getAllByRole("textbox");
    fireEvent.change(inputs[0]!, { target: { value: "1" } });
    fireEvent.change(inputs[1]!, { target: { value: "2" } });

    const submitBtn = screen.getByRole("button", { name: "Submit" });
    expect(submitBtn).toBeDisabled();
  });
});
