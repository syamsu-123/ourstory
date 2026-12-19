import React from "react";
import { Heart } from "lucide-react";

export function Loading({ text = "Membuka lembaran cerita...", fullScreen = false }) {
  const content = (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="relative flex items-center justify-center mb-5">
        <div className="w-14 h-14 rounded-[20px] icon-soft flex items-center justify-center text-romantic-pink">
          <Heart className="w-6 h-6 fill-romantic-pink animate-pulse" />
        </div>
        <div className="absolute inset-0 rounded-[20px] bg-romantic-pink/20 blur-xl animate-breathe" />
      </div>
      <p className="text-xs sm:text-sm font-serif tracking-wider text-ink-2/80">
        {text}
      </p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="dialog-backdrop z-50 flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
}

export function SkeletonCard() {
  return (
    <div className="surface-organic rounded-[24px] p-4 animate-pulse space-y-3">
      <div className="h-44 bg-white/[0.045] rounded-[18px]" />
      <div className="h-4 bg-white/[0.07] rounded-full w-3/4" />
      <div className="h-3 bg-white/[0.04] rounded-full w-1/2" />
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export default Loading;
