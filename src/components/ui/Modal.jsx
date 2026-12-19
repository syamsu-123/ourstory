import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, LogOut } from "lucide-react";
import Button from "./Button";

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "max-w-lg",
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 modal-shell overflow-hidden"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="dialog-backdrop"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={`dialog-panel surface-elevated ${maxWidth} p-4 sm:p-7 text-white flex flex-col`}
          >
            {/* Soft ambient light */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-56 h-28 bg-romantic-pink/20 blur-3xl pointer-events-none rounded-full" />

            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5 relative shrink-0">
              <div className="min-w-0">
                {title && (
                  <h3 className="text-lg sm:text-xl font-serif font-medium text-white tracking-wide break-anywhere">
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className="text-xs text-ink-muted mt-1 break-anywhere">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="icon-button shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="relative min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Konfirmasi",
  description,
  confirmLabel = "Ya, lanjutkan",
  cancelLabel = "Batal",
  loading = false,
  danger = false,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
      <div className="space-y-4">
        <p className="text-sm text-ink-muted leading-relaxed break-anywhere">
          {description}
        </p>

        <div className="dialog-footer -mx-4 sm:-mx-7 mt-5 px-4 sm:px-7 py-4 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            variant={danger ? "danger" : "romantic"}
            onClick={onConfirm}
            loading={loading}
            icon={danger ? LogOut : undefined}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default Modal;
