import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music2,
  Loader2,
} from "lucide-react";
import { getRelationshipData } from "../../services/relationshipService";
import { parseLyrics } from "../../utils/lyricsUtils";

/*
  Playlist lagu "Our Story".
  Lagu utama diambil dari halaman Pengaturan (upload mp3 via Cloudinary).
  Urutan di atas sebagai fallback bila belum ada lagu yang diunggah.
  Taruh file mp3 di folder `public/music/` untuk fallback lokal.
*/
const DEFAULT_TRACKS = [
  { title: "Our Song", file: "/music/our-song.mp3" },
];

export const SONG_UPDATED_EVENT = "our-story:song-updated";

async function resolveTracks() {
  try {
    const data = await getRelationshipData();
    if (Array.isArray(data?.songs) && data.songs.length > 0) {
      return data.songs
        .map((s) => ({
          title: s.title || "Our Song",
          file: s.url,
          lyrics: s.lyrics || "",
        }))
        .filter((t) => t.file);
    }
    if (data?.songUrl) {
      return [{ title: data.songTitle || "Our Song", file: data.songUrl, lyrics: "" }];
    }
  } catch (err) {
    console.error("Load song track error:", err);
  }
  return DEFAULT_TRACKS;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/* Lirik per baris, sinkron dengan waktu lagu */
const LYRIC_LINE_HEIGHT = 22;
const LYRIC_VISIBLE_LINES = 3;

function SyncLyrics({ lyrics, duration, currentTime }) {
  const timed = useMemo(
    () => parseLyrics(lyrics, duration),
    [lyrics, duration]
  );

  let active = 0;
  for (let i = 0; i < timed.length; i++) {
    if (currentTime >= timed[i].time) active = i;
  }

  if (timed.length === 0) return null;

  const containerHeight = LYRIC_VISIBLE_LINES * LYRIC_LINE_HEIGHT;
  const offset =
    containerHeight / 2 -
    LYRIC_LINE_HEIGHT / 2 -
    active * LYRIC_LINE_HEIGHT;

  return (
    <div
      className="overflow-hidden relative w-full pointer-events-none"
      style={{ height: containerHeight }}
    >
      <div
        className="absolute inset-x-0 transition-transform duration-500 ease-out"
        style={{ transform: `translateY(${offset}px)` }}
      >
        {timed.map((line, index) => (
          <p
            key={`${index}-${line.time}`}
            className={`truncate text-center transition-all duration-300 ${
              index === active
                ? "text-white font-semibold opacity-100"
                : "text-ink-muted opacity-70"
            }`}
            style={{
              height: LYRIC_LINE_HEIGHT,
              lineHeight: `${LYRIC_LINE_HEIGHT}px`,
              fontSize: 12,
            }}
          >
            {line.text || "\u00A0"}
          </p>
        ))}
      </div>

      {/* Fade atas & bawah agar menyatu dengan topbar */}
      <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-app/80 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-app/80 to-transparent pointer-events-none" />
    </div>
  );
}

export function MusicPlayer() {
  const [tracks, setTracks] = useState([]);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const audioRef = useRef(null);
  const progressRef = useRef(null);

  const currentTrack = tracks[trackIndex];

  const skipNext = useCallback(() => {
    if (tracks.length === 0) return;
    setTrackIndex((i) => (i + 1) % tracks.length);
  }, [tracks.length]);

  const skipPrev = useCallback(() => {
    if (tracks.length === 0) return;
    setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length);
  }, [tracks.length]);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onLoaded = () => {
      setDuration(audio.duration || 0);
      setLoading(false);
      setError(false);
    };
    const onWaiting = () => setLoading(true);
    const onPlaying = () => {
      setLoading(false);
      setError(false);
      setPlaying(true);
    };
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      if (tracks.length > 1) {
        setPlaying(true);
        skipNext();
      } else {
        setPlaying(false);
      }
    };
    const onError = () => {
      setLoading(false);
      setError(true);
      setPlaying(false);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("canplay", onLoaded);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("play", onPlaying);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("canplay", onLoaded);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("play", onPlaying);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skipNext]);

  useEffect(() => {
    let cancelled = false;

    const loadTracks = () => {
      resolveTracks().then((list) => {
        if (cancelled) return;
        setTracks(list);
        setTrackIndex(0);
        setCurrentTime(0);
        setDuration(0);
        setError(false);
      });
    };

    loadTracks();

    const onSongUpdated = () => loadTracks();
    window.addEventListener(SONG_UPDATED_EVENT, onSongUpdated);

    return () => {
      cancelled = true;
      window.removeEventListener(SONG_UPDATED_EVENT, onSongUpdated);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!currentTrack) return;
    audio.src = currentTrack.file;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    if (playing) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackIndex, currentTrack?.file]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          setError(true);
          setLoading(false);
        });
    } else {
      audio.pause();
    }
  }, []);

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const bar = progressRef.current;
    if (!audio || !bar || !Number.isFinite(audio.duration)) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    audio.currentTime = ratio * audio.duration;
    setCurrentTime(audio.currentTime);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const audio = audioRef.current;
      if (audio && Number.isFinite(audio.currentTime)) {
        audio.currentTime += e.key === "ArrowLeft" ? -5 : 5;
      }
    } else if (e.key === " ") {
      e.preventDefault();
      togglePlay();
    }
  };

  const progressPct = duration
    ? (currentTime / duration) * 100
    : 0;

  if (tracks.length === 0) return null;

  return (
    <>
      {/* Lirik di tengah topbar, tampil saat lagu diputar */}
      {playing && currentTrack.lyrics && (
        <div className="fixed top-0 left-1/2 -translate-x-1/2 h-16 hidden lg:flex items-center justify-center z-30 pointer-events-none w-[min(420px,36vw)]">
          <SyncLyrics
            key={currentTrack.file}
            lyrics={currentTrack.lyrics}
            duration={duration}
            currentTime={currentTime}
          />
        </div>
      )}

      <div
        className={`flex items-center gap-2 rounded-2xl ring-1 ring-white/[0.045] transition-all duration-[420ms] ease-organic ${
          playing
            ? "bg-white/[0.07] shadow-glow-sm"
            : "bg-white/[0.035] hover:bg-white/[0.065]"
        }`}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setExpanded(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setExpanded(false);
        }}
      >
      {/* Vinyl disc */}
      <div className="relative pl-2 py-1.5">
        <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-romantic-pink to-romantic-pinkSoft flex items-center justify-center shrink-0">
          <div className="absolute inset-[3px] rounded-full border border-white/30" />
          <div className="absolute w-1.5 h-1.5 rounded-full bg-white/90" />
          {!playing && <div className="absolute rounded-full bg-app/70 w-6 h-6" />}
        </div>
      </div>

      {/* Title + progress (expanded on hover / focus) */}
      <div
        className={`min-w-0 transition-all duration-300 overflow-hidden ${
          expanded ? "max-w-[140px] sm:max-w-[180px] opacity-100" : "max-w-0 opacity-0 hidden sm:block"
        }`}
      >
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="w-full text-left group"
          title={error ? "Lagu tidak ditemukan" : currentTrack.title}
        >
          <p
            className={`text-[11px] font-medium leading-tight truncate ${
              error ? "text-rose-300" : "text-white"
            }`}
          >
            {error ? "Lagu tidak ditemukan" : currentTrack.title}
          </p>
          <div
            ref={progressRef}
            role="slider"
            aria-label="Seek lagu"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            tabIndex={0}
            onClick={handleSeek}
            onKeyDown={handleKeyDown}
            className="mt-1 h-1 w-20 sm:w-28 rounded-full bg-white/10 cursor-pointer group/bar relative"
          >
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-romantic-pink to-romantic-pinkSoft"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-[9px] text-ink-muted tabular-nums mt-0.5">
            {formatTime(currentTime)} / {formatTime(duration)}
          </p>
        </button>
      </div>

      {/* Controls */}
      {expanded && tracks.length > 1 && (
        <button
          type="button"
          onClick={skipPrev}
          className="p-1.5 text-ink-muted hover:text-romantic-pinkSoft rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Lagu sebelumnya"
          title="Lagu sebelumnya"
        >
          <SkipBack className="w-4 h-4" />
        </button>
      )}

      <button
        type="button"
        onClick={togglePlay}
        disabled={loading}
        className="p-2 mx-0.5 text-white rounded-xl bg-gradient-to-tr from-romantic-pink to-romantic-purple shadow-glow-sm hover:shadow-glow transition-all duration-350 disabled:opacity-70"
        aria-label={playing ? "Jeda lagu" : "Putar lagu"}
        title={playing ? "Jeda" : "Putar"}
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : playing ? (
          <Pause className="w-4 h-4 fill-current" />
        ) : (
          <Play className="w-4 h-4 fill-current translate-x-px" />
        )}
      </button>

      {expanded && tracks.length > 1 && (
        <button
          type="button"
          onClick={skipNext}
          className="p-1.5 text-ink-muted hover:text-romantic-pinkSoft rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Lagu selanjutnya"
          title="Lagu selanjutnya"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      )}

      {!expanded && (
        <div className="pr-2 text-ink-muted" title="Our Song">
          <Music2 className="w-3.5 h-3.5" />
        </div>
      )}
      </div>
    </>
  );
}

export default MusicPlayer;