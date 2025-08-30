import React from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "filled",
  size = "md",
}) => {
  const variantClasses = {
    filled: "bg-gray-100 border border-gray-300",
    outlined: "bg-white border border-blue-500",
    ghost: "bg-transparent border-none",
  };
  const sizeClasses = {
    sm: "py-1 px-2 text-sm",
    md: "py-2 px-3 text-base",
    lg: "py-3 px-4 text-lg",
  };

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="font-medium" aria-label={label}>
          {label}
        </label>
      )}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={invalid}
        className={`rounded ${variantClasses[variant]} ${sizeClasses[size]} ${
          invalid ? "border-red-500" : ""
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      />
      {helperText && !invalid && (
        <span className="text-xs text-gray-500">{helperText}</span>
      )}
      {invalid && errorMessage && (
        <span className="text-xs text-red-500">{errorMessage}</span>
      )}
    </div>
  );
};