import { Eye, EyeOff } from "lucide-react";
import {
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface TextInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "name"> {
  label?: string;
  labelRight?: ReactNode;
  icon?: ReactNode;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  allowPasswordToggle?: boolean;
}

export function TextInput({
  label,
  labelRight,
  icon,
  error,
  registration,
  id: customId,
  className = "",
  type = "text",
  allowPasswordToggle = type === "password",
  ...inputProps
}: TextInputProps) {
  const generatedId = useId();
  const inputId = customId ?? registration.name ?? generatedId;
  const errorId = `${inputId}-error`;
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = type === "password" && allowPasswordToggle;
  const resolvedType = isPasswordField
    ? showPassword
      ? "text"
      : "password"
    : type;

  const leftPadding = icon ? "pl-11" : "pl-4";
  const rightPadding = isPasswordField ? "pr-11" : "pr-4";

  return (
    <div className="flex flex-col gap-1.5">
      {(label || labelRight) && (
        <div className="flex items-center justify-between">
          {label ? (
            <label
              htmlFor={inputId}
              className="font-sans text-xs font-semibold leading-4 tracking-wide text-stone-700"
            >
              {label}
            </label>
          ) : (
            <span />
          )}
          {labelRight}
        </div>
      )}

      <div className="relative flex w-full items-center">
        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[14px] flex size-5 items-center justify-center text-stone-500"
          >
            {icon}
          </span>
        )}

        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...registration}
          {...inputProps}
          className={`w-full rounded-xl bg-stone-100 py-3.5 ${leftPadding} ${rightPadding} font-sans text-base font-normal text-stone-900 placeholder:text-stone-500 outline outline-1 outline-offset-[-1px] transition focus:bg-white focus:outline-2 ${
            error
              ? "outline-red-500 focus:outline-red-500"
              : "outline-stone-200 focus:outline-orange-800"
          } ${className}`}
        />

        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 flex size-9 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-700 focus:outline-none"
          >
            {showPassword ? (
              <EyeOff className="size-5" strokeWidth={1.75} />
            ) : (
              <Eye className="size-5" strokeWidth={1.75} />
            )}
          </button>
        )}
      </div>

      {error?.message && (
        <p id={errorId} role="alert" className="font-sans text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
}