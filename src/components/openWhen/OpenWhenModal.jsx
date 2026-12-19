import React from "react";
import { Heart, Sparkles, Trash2, Pencil } from "lucide-react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";

export function OpenWhenModal({ card, isOpen, onClose, onDelete, onEdit }) {
  if (!card) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={card.title}
      subtitle={card.description}
      maxWidth="max-w-lg"
    >
      <div className="space-y-6">
        {/* Decorative quote badge */}
        <div className="flex items-center gap-2 text-xs text-romantic-pinkSoft pill-soft px-3.5 py-1.5 rounded-full w-fit">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Buka hanya saat momen ini tiba</span>
        </div>

        {/* Card Letter Paper */}
        <div className="rounded-[20px] surface-inset p-6 sm:p-7 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-romantic-pink/10 rounded-full blur-2xl pointer-events-none" />

          <p className="font-serif text-sm sm:text-base text-ink-2 leading-relaxed whitespace-pre-line tracking-wide">
            {card.content}
          </p>
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between text-xs text-ink-muted pt-3 border-t border-white/[0.06]">
          <span className="flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-romantic-pink fill-romantic-pink" />
            <span>Dari: {card.authorId || "Syamsu"}</span>
          </span>

          <div className="flex items-center gap-3">
            {onEdit && (
              <button
                onClick={() => onEdit(card)}
                className="pill-soft rounded-full inline-flex items-center gap-1 text-xs px-2.5 py-1.5"
                aria-label="Edit kartu ini"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Kartu</span>
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => {
                  onDelete(card.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1 text-xs rounded-full px-2.5 py-1.5 text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                aria-label="Hapus kartu ini"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Kartu</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={onClose} size="sm">
            Tutup Pesan Ini ♡
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default OpenWhenModal;
