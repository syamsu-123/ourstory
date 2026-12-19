/* Kata/frasa yang umum ditempel di judul file lagu dan layak dibuang
   saat judul diambil dari nama file. */
const SONG_FLAFF_WORDS = [
  "official",
  "official audio",
  "official video",
  "official music video",
  "lyrics",
  "lyric video",
  "audio",
  "video",
  "instrumental",
  "karaoke",
  "cover",
  "remix",
  "extended",
  "extended mix",
  "original mix",
  "clip",
  "club mix",
  "mp3",
  "hd",
  "hq",
  "flac",
  "8d",
  "speed up",
  "sped up",
  "slowed",
  "slowed reverb",
  "reverb",
  "128kbps",
  "192kbps",
  "256kbps",
  "320kbps",
];

function toTitleCase(word) {
  if (/^[A-Z0-9]{2,5}$/.test(word)) return word;
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

/* Bersihkan nama file lagu menjadi judul yang ringkas, misal:
   "Bunga_Abadi (Official Audio) [320kbps].mp3" -> "Bunga Abadi" */
export function cleanSongFileName(fileName) {
  if (!fileName || typeof fileName !== "string") return "";

  let name = fileName.replace(/\.[^/.]+$/, "");

  // Buang kelompok teks dalam tanda kurung/siku (Official, Lyrics, dll.)
  if (name.includes("[") || name.includes("(")) {
    name = name.replace(/\([^)]*\)/g, " ").replace(/\[[^\]]*\]/g, " ");
  }

  // Ganti separator umum jadi spasi lalu rapikan spasi berlebih
  name = name.replace(/[_-]+/g, " ").replace(/[.]+/g, " ").replace(/\s+/g, " ").trim();

  // Buang kata "sampah" yang tersisa di mana pun pada nama
  const words = name.split(" ").filter((word) => {
    const lower = word.toLowerCase();
    return !SONG_FLAFF_WORDS.includes(lower);
  });

  let title = words.join(" ").replace(/\s+/g, " ").trim();
  if (!title) return "Our Song";

  title = words
    .map(toTitleCase)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  return title;
}