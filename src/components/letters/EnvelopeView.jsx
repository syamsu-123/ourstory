import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Calendar, User, Trash2, Heart, Sparkles, Pencil } from "lucide-react";
import { formatDate } from "../../utils/date";

export function EnvelopeView({ letter, onDelete, onEdit }) {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    setIsOpened(false);
  }, [letter?.id]);

  if (!letter) {
    return (
      <div className="surface-organic h-full min-h-[380px] rounded-[24px] flex flex-col items-center justify-center p-8 text-center">
        <div className="icon-soft w-14 h-14 rounded-[20px] flex items-center justify-center mb-4">
          <Mail className="w-6 h-6" />
        </div>
        <h4 className="font-serif text-base text-white">Pilih sebuah surat</h4>
        <p className="text-xs text-ink-muted max-w-xs mt-1.5 leading-relaxed">
          Buka surat di samping untuk membaca ungkapan hati yang tersimpan ♡
        </p>
      </div>
    );
  }

  return (
    <div className="surface-organic h-full rounded-[24px] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
      {/* Background seal glow */}
      <div className="absolute -top-16 right-0 w-64 h-64 bg-romantic-pink/[0.1] rounded-full blur-[80px] pointer-events-none" />

      {/* Letter Content or Closed Envelope State */}
      <AnimatePresence mode="wait">
        {!isOpened ? (
          /* Closed Envelope Interactive State */
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 flex flex-col items-center justify-center text-center p-6 my-auto"
          >
            {/* Envelope visual */}
            <div className="relative mb-6 cursor-pointer group" onClick={() => setIsOpened(true)}>
              <div className="w-48 h-32 rounded-[24px] surface-elevated flex items-center justify-center group-hover:scale-[1.04] transition-transform duration-[420ms] ease-organic relative overflow-hidden">
                {/* Envelope fold styling */}
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/[0.08] to-transparent" />
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-romantic-pink to-romantic-purple flex items-center justify-center shadow-glow text-white">
                  <Heart className="w-6 h-6 fill-white" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 p-1.5 rounded-full pill-soft">
                <Sparkles className="w-4 h-4 animate-spin text-romantic-pinkSoft" />
              </div>
            </div>

            <span className="text-[11px] text-romantic-pinkSoft font-semibold uppercase tracking-[0.2em] mb-1.5">
              Surat Masih Tersegel
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-white mb-2">
              {letter.title}
            </h3>
            <p className="text-xs text-ink-muted max-w-sm mb-6">
              Tertulis pada {formatDate(letter.date)} untuk {letter.recipientId || "kamu"}
            </p>

            <button
              onClick={() => setIsOpened(true)}
              className="btn-romantic px-6 py-2.5 rounded-2xl text-xs font-semibold"
            >
              Buka Surat Ini ♡
            </button>
          </motion.div>
        ) : (
          /* Opened Letter Paper */
          <motion.div
            key="letter-paper"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 flex flex-col justify-between"
          >
            <div>
              {/* Letter Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <Calendar className="w-3.5 h-3.5 text-romantic-pinkSoft" />
                    <span>{formatDate(letter.date)}</span>
                  </div>
                  <h3 className="card-title text-2xl tracking-wide mt-1">
                    {letter.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsOpened(false)}
                    className="pill-idle rounded-full text-xs px-3 py-1.5"
                  >
                    Tutup Surat
                  </button>
                  {onEdit && (
                    <button
                      onClick={() => onEdit(letter)}
                      className="p-1.5 text-romantic-pinkSoft hover:text-white hover:bg-white/[0.07] rounded-full transition-colors duration-300"
                      title="Edit surat"
                      aria-label="Edit surat"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(letter.id)}
                      className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-full transition-colors duration-300"
                      title="Hapus surat"
                      aria-label="Hapus surat"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="divider-soft mb-6" />

              {/* Letter Content (Paper feel) */}
              <div className="rounded-[20px] surface-inset p-5 sm:p-8 max-h-[50dvh] lg:max-h-[50vh] overflow-y-auto overscroll-contain">
                <p className="font-serif text-sm sm:text-base text-ink-2 leading-relaxed whitespace-pre-line tracking-wide font-normal">
                  {letter.content}
                </p>
              </div>
            </div>

            {/* Author Sign-off */}
            <div className="pt-6 mt-6">
              <div className="divider-soft mb-4" />
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-romantic-pinkSoft" />
                  <span>
                    Dari: <strong className="text-white font-medium">{letter.authorId || "Syamsu"}</strong>
                  </span>
                </div>
                <span className="font-serif italic text-romantic-pinkSoft">
                  With endless love ♡
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default EnvelopeView;
