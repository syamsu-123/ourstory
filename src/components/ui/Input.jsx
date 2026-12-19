import React, { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export const Input = forwardRef(function Input(
  {
    label,
    error,
    helper,
    icon: Icon,
    type = "text",
    togglePassword = false,
    className = "",
    as = "input",
    id,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const [showPassword, setShowPassword] = useState(false);
  const Component = as === "textarea" ? "textarea" : "input";
  const inputType = togglePassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label
          htmlFor={inputId}
          className="field-label"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-muted">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <Component
          id={inputId}
          ref={ref}
          type={inputType}
          className={`field-base placeholder-ink-muted/50 ${
            Icon ? "!pl-10" : ""
          } ${togglePassword ? "!pr-11" : ""} ${
            as === "textarea" ? "!min-h-[100px] resize-y" : ""
          } ${
            error ? "!border-red-500/60 focus:!border-red-500 focus:!shadow-none" : ""
          } ${className}`}
          {...props}
        />
        {togglePassword && as !== "textarea" && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-ink-muted hover:text-romantic-pinkSoft transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-romantic-pink/40 rounded-full"
            aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            aria-pressed={showPassword}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
      {helper && !error && (
        <p className="text-xs text-ink-muted mt-1">{helper}</p>
      )}
    </div>
  );
});

export default Input;
