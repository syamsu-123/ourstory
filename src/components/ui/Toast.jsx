import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useToast } from "../../context/ToastContext";
import { isNativePlatform } from "../../utils/native";

export function ToastContainer() {
  const { toasts, removeToast } = useToast();
  const isNative = isNativePlatform();

  const iconMap = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />,
    info: <Info className="w-4 h-4 text-romantic-pinkSoft shrink-0" />,
  };

  return (
    <div
      className="fixed right-0 left-0 sm:left-auto sm:right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-full mx-auto sm:mx-0 pointer-events-none px-4 sm:px-0"
      style={{
        bottom: isNative
          ? "calc(5rem + var(--app-safe-bottom, var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px))))"
          : "max(1.25rem, var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)))",
      }}
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded-2xl surface-elevated text-white text-xs sm:text-sm"
          >
            <div className="flex items-center gap-2.5">
              {iconMap[toast.type] || iconMap.info}
              <span className="font-medium text-ink-2">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="icon-button shrink-0"
              aria-label="Tutup notifikasi"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default ToastContainer;
