import { render, screen, fireEvent } from "@testing-library/react";
import { InputField } from "../components/InputField/InputField";
import "@testing-library/jest-dom";

describe("InputField", () => {
  it("renders label and input", () => {
    render(<InputField label="Test Label" />);
    expect(screen.getByLabelText("Test Label")).toBeInTheDocument();
  });

  it("shows helper text", () => {
    render(<InputField helperText="Help me" />);
    expect(screen.getByText("Help me")).toBeInTheDocument();
  });

  it("shows error message when invalid", () => {
    render(<InputField invalid errorMessage="Error!" />);
    expect(screen.getByText("Error!")).toBeInTheDocument();
  });

  it("calls onChange when input changes", () => {
    const handleChange = jest.fn();
    render(<InputField onChange={handleChange} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "abc" } });
    expect(handleChange).toHaveBeenCalled();
  });
});