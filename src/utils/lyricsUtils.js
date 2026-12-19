/* Utilitas lirik bernomor waktu.
   Mendukung:
   1. Format LRC/synced  -> tiap baris diawali timestamp, misal:
        [00:12.50]Kau adalah bintang
        [00:16.20]Yang menerangi ...
   2. Lirik polos        -> otomatis dibagi rata merata di sepanjang durasi lagu.
*/

const LRC_TIME_RE = /\[(\d{1,2}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
const META_TAG_RE = /^\[[a-zA-Z]+:/;

function parseLrcLine(line) {
  const timeTags = [];
  let match;
  LRC_TIME_RE.lastIndex = 0;
  while ((match = LRC_TIME_RE.exec(line)) !== null) {
    const minutes = parseInt(match[1], 10);
    const seconds = parseInt(match[2], 10);
    const fraction = match[3]
      ? parseFloat(`0.${match[3]}`)
      : 0;
    timeTags.push(minutes * 60 + seconds + fraction);
  }
  const text = line.replace(LRC_TIME_RE, "").trim();

  if (timeTags.length > 0) {
    return timeTags.map((time) => ({ time, text: text || "♪" }));
  }
  return [{ time: null, text }];
}

function plainLines(lyrics) {
  return lyrics
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "";
      if (META_TAG_RE.test(trimmed)) return "";
      return trimmed.replace(LRC_TIME_RE, "").trim() || "♪";
    })
    .filter(Boolean);
}

/* Ubah teks lirik menjadi daftar { time, text } berurutan waktu. */
export function parseLyrics(lyrics, fallbackDuration = 0) {
  if (!lyrics || typeof lyrics !== "string") return [];

  const rawLines = lyrics.split("\n");
  const timed = [];
  let hasTimestamp = false;
  let allTimed = true;

  for (const line of rawLines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (META_TAG_RE.test(trimmed)) continue;

    const parsed = parseLrcLine(trimmed);
    if (parsed[0].time === null) {
      allTimed = false;
      const text = parsed[0].text.trim();
      if (text) timed.push({ time: null, text });
    } else {
      hasTimestamp = true;
      timed.push(...parsed);
    }
  }

  if (allTimed && hasTimestamp) {
    return timed.sort((a, b) => a.time - b.time);
  }

  // Lirik polos: sebar baris secara merata di sepanjang durasi lagu
  const lines = plainLines(lyrics);
  const duration =
    Number.isFinite(fallbackDuration) && fallbackDuration > 0
      ? fallbackDuration
      : 180;
  const step = lines.length ? duration / lines.length : 0;
  return lines.map((text, index) => ({ time: index * step, text }));
}