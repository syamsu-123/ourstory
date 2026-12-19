import React from "react";
import { Heart } from "lucide-react";
import Button from "./Button";

export function EmptyState({
  icon: Icon = Heart,
  title = "Belum ada kenangan di sini.",
  subtitle = "Maybe this is where our next memory goes. ♡",
  actionLabel,
  onAction,
}) {
  return (
    <div className="surface-organic rounded-[24px] flex flex-col items-center justify-center text-center p-8 sm:p-12 my-6">
      <div className="relative mb-5">
        <div className="w-16 h-16 rounded-[22px] icon-soft flex items-center justify-center text-romantic-pinkSoft">
          <Icon className="w-7 h-7" />
        </div>
        <div className="absolute inset-0 rounded-[22px] bg-romantic-pink/20 blur-2xl -z-10" />
      </div>

      <h4 className="text-base sm:text-lg font-serif font-medium text-white mb-1.5">
        {title}
      </h4>
      <p className="text-xs sm:text-sm text-ink-muted max-w-sm mb-6 leading-relaxed">
        {subtitle}
      </p>

      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
