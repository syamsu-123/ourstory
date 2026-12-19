export const APP_NAME = "OUR STORY";
export const APP_TAGLINE = "Two hearts. One story.";
export const APP_DESCRIPTION = "A private digital memory space. Only for us. Always.";

export const STORAGE_KEYS = {
  THEME: "our_story_theme",
  USER: "our_story_local_user",
  RELATIONSHIP: "our_story_relationship",
  DEMO_DATA: "our_story_demo_data_v1",
};

/* Pilihan tema. `key` harus sama dengan class pada <html> dan nilai di
   src/index.css. `preview` hanya untuk pratinjau di halaman Pengaturan. */
export const THEMES = [
  {
    key: "dark",
    name: "Dark Romantic",
    badge: "Default",
    description: "Gelap, hangat, sinematik & nyaman di malam hari",
    preview: { app: "#0B1020", surface: "#151D33", accent: "#E88ABF" },
  },
  {
    key: "light",
    name: "Soft Midnight",
    badge: null,
    description: "Kontras lembut dengan rona navy yang teduh",
    preview: { app: "#0F162B", surface: "#1B2440", accent: "#A995E8" },
  },
];

export const DEFAULT_RELATIONSHIP = {
  startDate: "2023-11-12T00:00:00.000Z",
  personA: "Syamsu",
  personB: "My Love",
  anniversaryNote: "Every second with you is a gift."
};

export const MAX_FILE_SIZE_MB = 10;
export const MAX_SONGS = 10;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

export const NOTE_CATEGORIES = [
  { id: "all", label: "Semua Catatan" },
  { id: "things-i-like", label: "Things I Like About You" },
  { id: "dont-forget", label: "Things I Don't Want To Forget" },
  { id: "random-thoughts", label: "Random Thoughts" },
  { id: "random", label: "Random" },
  { id: "future-plans", label: "Future Plans" },
];

export const OPEN_WHEN_CATEGORIES = [
  { id: "sad", title: "Open when you're sad", icon: "Frown", defaultMsg: "Ketika harimu terasa berat, ingat bahwa ada seseorang yang selalu mendoakanmu dan siap memelukmu erat." },
  { id: "miss-me", title: "Open when you miss me", icon: "Heart", defaultMsg: "Aku mungkin tidak selalu ada di sampingmu saat ini, tapi kamu selalu ada di setiap detak jantung dan pikiranku." },
  { id: "angry", title: "Open when you're angry", icon: "Flame", defaultMsg: "Tarik napas perlahan... Apapun yang membuatmu kesal atau jika aku berbuat salah, maafkan aku. We are on the same team." },
  { id: "cant-sleep", title: "Open when you can't sleep", icon: "Moon", defaultMsg: "Tutup matamu pelan-pelan. Bayangkan tempat terindah yang ingin kita kunjungi bersama. Selamat tidur bidadariku." },
  { id: "need-hug", title: "Open when you need a hug", icon: "Smile", defaultMsg: "Kirim pelukan virtual paling hangat dan erat khusus untuk kamu. Hangatnya nyata, percayalah." },
  { id: "anniversary", title: "Open on our anniversary", icon: "Sparkles", defaultMsg: "Selamat hari jadi cinta kita! Terima kasih telah berjalan sejauh ini bersamaku. Aku mencintaimu lebih dari kemarin." },
];

export const DEFAULT_FIRSTS_MILESTONES = [
  { id: "first-chat", title: "First Chat", icon: "MessageCircle", date: "2023-10-01", description: "Pesan pertama yang canggung tapi menjadi awal dari segalanya." },
  { id: "first-call", title: "First Call", icon: "PhoneCall", date: "2023-10-08", description: "Mendengar suaramu untuk pertama kali hingga larut malam tanpa terasa." },
  { id: "first-meet", title: "First Meet", icon: "Users", date: "2023-10-20", description: "Deg-degan melihat senyummu secara langsung di cafe favorit." },
  { id: "first-photo", title: "First Photo", icon: "Camera", date: "2023-10-20", description: "Foto berdua pertama kita yang masih sedikit malu-malu." },
  { id: "first-date", title: "First Date", icon: "Coffee", date: "2023-11-01", description: "Menghabiskan sore berjalan santai sambil bercerita tentang mimpi kita." },
  { id: "first-gift", title: "First Gift", icon: "Gift", date: "2023-11-05", description: "Hadiah kecil yang memiliki kenangan paling berharga." },
  { id: "first-ily", title: "First 'I Love You'", icon: "HeartHandshake", date: "2023-11-10", description: "Momen ketika kata itu terucap dari lubuk hati terdalam." },
  { id: "official-date", title: "Official Date", icon: "Award", date: "2023-11-12", description: "Hari kita memutuskan untuk merajut cerita indah ini berdua selamanya." },
];
