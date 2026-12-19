import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Trash2,
  Pencil,
  Heart,
  MessageCircle,
  PhoneCall,
  Users,
  Camera,
  Coffee,
  Gift,
  HeartHandshake,
  Award,
  Sparkles,
} from "lucide-react";
import { formatDate } from "../../utils/date";
import Button from "../ui/Button";

const ICONS = {
  MessageCircle,
  PhoneCall,
  Users,
  Camera,
  Coffee,
  Gift,
  HeartHandshake,
  Award,
  Sparkles,
  Heart,
};

export function FirstLightbox({
  milestone,
  isOpen,
  onClose,
  onDelete,
  onEdit,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [milestone]);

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

  if (!isOpen || !milestone) return null;

  const Icon = ICONS[milestone.icon] || Heart;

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
          className="dialog-panel surface-elevated max-w-2xl flex flex-col"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Tutup detail momen"
            className="dialog-close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="p-5 sm:p-8 overflow-y-auto overscroll-contain min-h-0 flex-1">
            <div className="flex items-center justify-between text-[11px] mb-4 pr-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full pill-soft">
                <Icon className="w-3.5 h-3.5" />
                <span>Milestone</span>
              </span>
              <span className="flex items-center gap-1 text-ink-muted">
                <Calendar className="w-3 h-3 text-romantic-pinkSoft" />
                {formatDate(milestone.date)}
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-wide leading-snug">
              {milestone.title}
            </h3>

            {milestone.description && (
              <div className="mt-5 pt-5 border-t border-white/[0.06]">
                <p className="text-sm sm:text-base text-ink-2 leading-relaxed whitespace-pre-line font-light">
                  {milestone.description}
                </p>
              </div>
            )}

            {milestone.photoUrl && (
              <div className="mt-5 preview-frame">
                <img
                  src={milestone.photoUrl}
                  alt={milestone.title}
                  className="w-full h-auto object-contain"
                />
              </div>
            )}
          </div>

          {/* Bottom Actions */}
          <div className="dialog-footer px-5 sm:px-8 py-4 sm:py-5 shrink-0">
            {confirmDelete ? (
              <div className="space-y-2">
                <p className="text-xs text-rose-300">
                  Yakin ingin menghapus momen ini? Tindakan tidak dapat
                  dibatalkan.
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(milestone.id)}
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
                  Momen pertama kita ♡
                </span>
                <div className="flex items-center gap-2">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(milestone)}
                      className="pill-soft rounded-full inline-flex items-center gap-1 text-xs px-2.5 py-1.5"
                      aria-label="Edit momen"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1 text-xs rounded-full px-2.5 py-1.5 text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                      aria-label="Hapus momen"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default FirstLightbox;
