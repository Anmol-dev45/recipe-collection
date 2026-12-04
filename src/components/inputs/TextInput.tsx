import { useId, type InputHTMLAttributes } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface TextInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "name"> {
  label?: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
}

export function TextInput({
  label,
  error,
  registration,
  id: customId,
  className = "",
  type = "text",
  ...inputProps
}: TextInputProps) {
  const generatedId = useId();
  const inputId = customId ?? registration.name ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={`flex flex-col gap-1.5 `}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-color-text-primary"
        >
          {label}
        </label>
      )}

      <div
        className={`self-stretch px-3 py-2 bg-color-surface-subtle rounded-xl outline-1 outline-offset-1 inline-flex flex-col justify-start items-start overflow-hidden transition focus-within:outline-2 ${
          error
            ? "outline-red-500 focus-within:outline-red-500"
            : "outline-color-border focus-within:outline-color-text-primary"
        }`}
      >
        <div className="self-stretch inline-flex justify-start items-center">
          <div className="flex-1 inline-flex flex-col justify-start items-start">
            <div className="self-stretch flex flex-col justify-start items-start overflow-hidden">
              <input
                id={inputId}
                type={type}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                {...registration}
                {...inputProps}
                className={`w-full bg-transparent justify-center text-color-text-primary placeholder:text-color-text-primary/50 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 focus:outline-none ${className}`}
              />
            </div>
          </div>
          <div className="self-stretch flex justify-start items-start">
            <div className="w-3.5 self-stretch min-w-3.5 opacity-0" />
          </div>
        </div>
      </div>

      {error?.message && (
        <p id={errorId} role="alert" className="text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
}