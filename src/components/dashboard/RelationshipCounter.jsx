import React from "react";
import { motion } from "framer-motion";
import { useRelationshipTimer } from "../../hooks/useRelationshipTimer";
import { formatDate } from "../../utils/date";
import { Heart } from "lucide-react";

export function RelationshipCounter({ startDate, coupleNames }) {
  const { days, hours, minutes, seconds } = useRelationshipTimer(startDate);

  const units = [
    { value: days, label: "Hari" },
    { value: hours, label: "Jam" },
    { value: minutes, label: "Menit" },
    { value: seconds, label: "Detik" },
  ];

  return (
    <div className="relative w-full rounded-[24px] surface-elevated p-5 sm:p-7 overflow-hidden">
      <div className="hero-glow -top-28 left-1/4 w-72 h-44 bg-romantic-pink/[0.14]" />
      <div className="hero-glow -bottom-32 right-0 w-64 h-44 bg-romantic-purple/[0.12]" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="icon-soft w-10 h-10 rounded-2xl flex items-center justify-center shrink-0">
            <Heart className="w-4 h-4 fill-romantic-pink text-romantic-pink" />
          </div>
          <div className="min-w-0">
            <span className="page-eyebrow text-[10px] font-semibold">
              Together Since
            </span>
            <p className="font-serif text-lg sm:text-2xl font-semibold text-gradient-romantic tracking-wide mt-0.5 truncate">
              {formatDate(startDate) || "12 November 2023"}
            </p>
          </div>
        </div>

        {coupleNames && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full pill-soft text-xs self-start sm:self-auto shrink-0">
            <span className="truncate">{coupleNames.personA || "Syamsu"}</span>
            <span className="text-romantic-pink">♡</span>
            <span className="truncate">{coupleNames.personB || "My Love"}</span>
          </div>
        )}
      </div>

      <div className="relative divider-soft mb-5" />

      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 text-center">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="timer-unit px-3 py-3.5 sm:py-4 flex flex-col items-center justify-center"
          >
            <motion.span
              key={`${unit.label}-${unit.value}`}
              initial={{ opacity: 0.35, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`${
                unit.label === "Hari" ? "timer-value-days" : ""
              } timer-value font-serif text-2xl sm:text-4xl font-semibold text-ink`}
            >
              {String(unit.value).padStart(2, "0")}
            </motion.span>
            <span className="text-[11px] sm:text-xs text-ink-muted tracking-wide mt-1">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RelationshipCounter;
