import React from "react";
import { Heart, MapPin, Calendar } from "lucide-react";
import { formatDate } from "../../utils/date";

export function MemoryCard({ memory, onClick, onToggleFavorite }) {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(memory.id, memory.isFavorite);
    }
  };

  return (
    <div
      onClick={() => onClick(memory)}
      className="group relative rounded-[24px] overflow-hidden surface-organic surface-organic-hover cursor-pointer flex flex-col"
    >
      {/* Photo Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-app-2">
        <img
          src={memory.imageUrl}
          alt={memory.title || "Memory Photo"}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[600ms] ease-organic group-hover:scale-[1.05]"
        />

        {/* Gradient overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-app/85 via-transparent to-black/15 opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Favorite Icon */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          className="icon-button absolute top-3 right-3 backdrop-blur-md z-10"
          aria-label={memory.isFavorite ? "Hapus dari favorit" : "Jadikan favorit"}
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-300 ${
              memory.isFavorite
                ? "fill-romantic-pink text-romantic-pink"
                : "text-white/80 group-hover:text-white"
            }`}
          />
        </button>

        {/* Location badge if present */}
        {memory.location && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md text-[11px] text-white/90">
            <MapPin className="w-3 h-3 text-romantic-pinkSoft" />
            <span className="truncate max-w-[150px]">{memory.location}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] text-ink-muted mb-1.5">
            <Calendar className="w-3 h-3 text-romantic-pinkSoft/80" />
            <span>{formatDate(memory.date)}</span>
          </div>
          <h4 className="card-title text-base line-clamp-1">
            {memory.title}
          </h4>
          {memory.caption && (
            <p className="text-xs text-ink-muted mt-1.5 line-clamp-2 leading-relaxed">
              {memory.caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MemoryCard;
