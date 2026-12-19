import React from "react";
import { motion } from "framer-motion";
import { Calendar, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../../utils/date";

export function TimelineItem({ event, index, onEdit, onDelete }) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex flex-col md:flex-row items-center w-full my-6 sm:my-8 group">
      {/* Central soft dot */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-app-2 flex items-center justify-center z-10 shadow-[0_0_0_4px_rgba(232,138,191,0.1),0_0_18px_-4px_rgba(232,138,191,0.5)]">
        <div className="w-2 h-2 rounded-full bg-gradient-to-tr from-romantic-pink to-romantic-purple" />
      </div>

      {/* Content wrapper with viewport entry animation */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full md:w-1/2 pl-12 md:pl-0 ${
          isEven ? "md:pr-10 md:text-right" : "md:pl-10 md:ml-auto md:text-left"
        }`}
      >
        <div className="surface-organic surface-organic-hover p-5 sm:p-6 rounded-[24px]">
          {/* Date Badge */}
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full pill-soft text-[11px] font-medium mb-3 ${
              isEven ? "md:ml-auto" : ""
            }`}
          >
            <Calendar className="w-3 h-3" />
            <span>{formatDate(event.date)}</span>
          </div>

          <h3 className="card-title text-lg sm:text-xl tracking-wide">
            {event.title}
          </h3>

          {event.description && (
            <p className="text-xs sm:text-sm text-ink-2/80 mt-2 leading-relaxed whitespace-pre-line font-light">
              {event.description}
            </p>
          )}

          {event.imageUrl && (
            <div className="mt-4 preview-frame aspect-video">
              <img
                src={event.imageUrl}
                alt={event.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[600ms] ease-organic hover:scale-[1.04]"
              />
            </div>
          )}

          {/* Edit & delete action buttons */}
          {(onEdit || onDelete) && (
            <div
              className={`mt-4 pt-3 flex items-center gap-4 ${
                isEven ? "md:justify-start" : "md:justify-end"
              } justify-end`}
            >
              {onEdit && (
                <button
                  onClick={() => onEdit(event)}
                  className="text-xs text-ink-muted hover:text-romantic-pinkSoft p-1 flex items-center gap-1 transition-colors duration-300"
                  title="Edit bab ini"
                  aria-label="Edit milestone"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              )}

              {onDelete && (
                <button
                  onClick={() => onDelete(event.id)}
                  className="text-xs text-ink-muted hover:text-rose-400 p-1 flex items-center gap-1 transition-colors duration-300"
                  title="Hapus bab ini"
                  aria-label="Hapus milestone"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default TimelineItem;
