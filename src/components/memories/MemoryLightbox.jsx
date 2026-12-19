import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, Trash2, Heart, Pencil } from "lucide-react";
import { formatDate } from "../../utils/date";
import Button from "../ui/Button";

export function MemoryLightbox({
  memory,
  isOpen,
  onClose,
  onDelete,
  onToggleFavorite,
  onEdit,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [memory]);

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

  if (!isOpen || !memory) return null;

  return (
    <AnimatePresence>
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
          onClick={onClose}
          className="dialog-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.25 }}
          className="dialog-panel surface-elevated max-w-4xl flex flex-col md:flex-row"
        >
          {/* Close button top right */}
          <button
            onClick={onClose}
            aria-label="Tutup lightbox"
            className="dialog-close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left/Top: Image section */}
          <div className="w-full md:w-3/5 bg-black/60 flex items-center justify-center p-2 sm:p-4 min-h-[180px] max-h-[42dvh] md:min-h-[280px] md:max-h-none overflow-hidden shrink-0">
            <img
              src={memory.imageUrl}
              alt={memory.title}
              className="max-h-full max-w-full object-contain rounded-xl"
            />
          </div>

          {/* Right/Bottom: Details section */}
          <div className="w-full md:w-2/5 p-5 sm:p-7 flex flex-col justify-between overflow-y-auto overscroll-contain min-h-0 bg-transparent md:border-l md:border-white/[0.05]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <Calendar className="w-3.5 h-3.5 text-romantic-pinkSoft" />
                  <span>{formatDate(memory.date)}</span>
                </div>
                <button
                  onClick={() => onToggleFavorite && onToggleFavorite(memory.id, memory.isFavorite)}
                  className="icon-button"
                  aria-label="Favorite"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      memory.isFavorite
                        ? "fill-romantic-pink text-romantic-pink"
                        : "text-ink-muted"
                    }`}
                  />
                </button>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white tracking-wide leading-snug">
                {memory.title}
              </h3>

              {memory.location && (
                <div className="flex items-center gap-1.5 text-xs text-romantic-pinkSoft mt-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{memory.location}</span>
                </div>
              )}

              {memory.caption && (
                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed whitespace-pre-line font-light">
                    {memory.caption}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Actions: Delete confirmation */}
            <div className="dialog-footer pt-6 mt-6">
              {confirmDelete ? (
                <div className="space-y-2">
                  <p className="text-xs text-rose-300">
                    Yakin ingin menghapus kenangan ini? Tindakan tidak dapat dibatalkan.
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => onDelete(memory.id)}
                      className="flex-1"
                    >
                      Ya, Hapus
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setConfirmDelete(false)}
                      className="flex-1"
                    >
                      Batal
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-ink-muted">
                    Diunggah oleh: {memory.createdBy || "Partner"}
                  </span>
                  <div className="flex items-center gap-1">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(memory)}
                        className="pill-soft rounded-full inline-flex items-center gap-1 text-xs px-2.5 py-1.5"
                        aria-label="Edit memori"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                    )}
                    <button
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1 text-xs rounded-full px-2.5 py-1.5 text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                      aria-label="Hapus memori"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default MemoryLightbox;
