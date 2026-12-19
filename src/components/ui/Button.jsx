import React from "react";
import { Loader2 } from "lucide-react";

export function Button({
  children,
  type = "button",
  variant = "romantic",
  size = "md",
  loading = false,
  disabled = false,
  icon: Icon,
  className = "",
  onClick,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-2xl transition-all duration-200 ease-organic focus:outline-none focus-visible:ring-2 focus-visible:ring-romantic-pink/40 focus-visible:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.985]";

  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5 min-h-[36px]",
    md: "px-4 py-2.5 text-sm gap-2 min-h-[42px]",
    lg: "px-6 py-3.5 text-base gap-2.5 min-h-[48px]",
  };

  const variantStyles = {
    romantic: "btn-romantic",
    secondary:
      "bg-white/[0.055] text-ink-2 hover:text-ink hover:bg-white/[0.09] shadow-inner-soft",
    outline:
      "bg-transparent text-romantic-pinkSoft ring-1 ring-inset ring-romantic-pink/30 hover:bg-romantic-pink/10 hover:ring-romantic-pink/45",
    ghost:
      "bg-transparent text-ink-2 hover:text-ink hover:bg-white/[0.055]",
    danger:
      "bg-rose-500/15 text-rose-200 ring-1 ring-inset ring-rose-400/20 hover:bg-rose-500/25 hover:text-rose-100",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${
        variantStyles[variant] || variantStyles.romantic
      } ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-current" />
          <span>Memuat...</span>
        </>
      ) : (
        <>
          {Icon && <Icon className="w-4 h-4 shrink-0" />}
          {children}
        </>
      )}
    </button>
  );
}

export default Button;
