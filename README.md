# OUR STORY ♡
> **"Two hearts. One story."**  
> *A private, sacred digital memory space crafted for two people in love.*

---

## 🌹 Ringkasan Project

**OUR STORY** adalah *private digital scrapbook & memory sanctuary* yang dirancang khusus untuk menyimpan setiap momen penting hubungan dua insan:
- 📸 **Memories Gallery**: Galeri foto kenangan dengan lightbox sinematik, tag lokasi, filter favorit, dan integrasi Cloudinary.
- ⏱️ **Realtime Relationship Counter**: Penghitung waktu kebersamaan (Hari, Jam, Menit, Detik) yang bergerak secara realtime di Beranda.
- 📖 **Cinematic Timeline**: Garis waktu vertikal bercahaya dengan penanda babak penting perjalanan cinta.
- ✉️ **Digital Letters**: Sistem surat digital dengan animasi amplop interaktif yang terbuka menjadi kertas surat romantis.
- 🌙 **Open When Letters**: Kumpulan kartu penguat hati (*Open when you're sad, Open when you miss me*, dsb.) untuk dibuka saat momennya tiba.
- ✨ **Our Firsts**: Koleksi *milestone* momen pertama (*First Chat, First Call, First Meet, First Photo, First Date, Official Date*).
- 📝 **Private Notes**: Ruang catatan pribadi dan rencana masa depan dengan kategori (*Things I Like About You, Future Plans*, dll).
- ⚙️ **Pengaturan & Personalisasi**: Konfigurasi tanggal jadian, nama pasangan, tema Dark Romantic / Soft Midnight, dan opsi manajemen data.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 8, JavaScript
- **Styling**: Tailwind CSS, CSS Custom Properties (Variables)
- **Animasi & Interaksi**: Framer Motion, HTML5 Canvas Starlight/Heart Particles
- **Ikonografi**: Lucide React
- **Routing**: React Router v7
- **Database & Auth**: Firebase Modular SDK v12 (Authentication & Cloud Firestore)
- **Image Storage**: Cloudinary (Unsigned upload preset)
- **Mobile (Android)**: Capacitor 8 (`@capacitor/android`, App, Keyboard, Splash Screen, Status Bar)
- **Hosting**: Firebase Hosting (`firebase.json`, `firestore.rules`)

---

## 🎨 Design System

- **Tema**: Dark Romantic, Cinematic, Elegant, Minimal, Modern, Private
- **Palet Warna**:
  - Background: `#070910`, `#0B0E17`, `#101522`
  - Surface: `#111624`, `#151A29`, `#1A2030`
  - Romantic Accent: `#FF6B9D`, `#FF8FB5`, `#F7B2C8`
  - Typography Text: `#FFFFFF`, `#D7D9E0`, `#9297A8`
- **Tipografi**:
  - *Playfair Display* untuk sentuhan romantis pada judul dan kutipan
  - *Plus Jakarta Sans* / *Inter* untuk kenyamanan membaca di desktop maupun mobile

---

## 📂 Struktur Direktori

```text
assets/                      # Sumber ikon & splash untuk generate Android
android/                     # Native project Android (Capacitor)
capacitor.config.json        # Konfigurasi app Android (appId, appName, splash, status bar)
src/
├── assets/                  # Aset statis & logo
├── components/
│   ├── dashboard/           # RelationshipCounter & Hero
│   ├── layout/              # Sidebar, MobileSidebar, BottomNav, Topbar, AppLayout, navItems
│   ├── letters/             # EnvelopeView, WriteLetterModal
│   ├── memories/            # MemoryCard, MemoryLightbox, AddMemoryModal
│   ├── openWhen/            # OpenWhenModal, AddOpenWhenModal
│   ├── ourFirsts/           # AddFirstModal
│   ├── timeline/            # TimelineItem, AddTimelineModal
│   └── ui/                  # Button, Card, Modal, Input, EmptyState, Loading, Toast, Particles
├── context/                 # AuthContext, ThemeContext, ToastContext
├── hooks/                   # useAuth, useFirestore, useRelationshipTimer
├── pages/                   # Login, Dashboard, Memories, Timeline, Letters, OpenWhen, OurFirsts, PrivateNotes, Settings, NotFound
├── routes/                  # ProtectedRoute
├── services/                # firebase, authService, memoryService, timelineService, letterService, openWhenService, firstsService, privateNotesService, relationshipService, cloudinaryService, localStore, seedData
├── utils/                   # date, validation, constants, native (Capacitor setup)
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🔐 Keamanan & Akses Terbatas (Private Sanctuary)

Website ini **bukan sosial media publik**. Hanya 2 akun pasangan yang diizinkan masuk dan mengakses konten:
1. **Allowlist Email**: Dikonfigurasi melalui environment variable `VITE_ALLOWED_EMAILS` (contoh: `syamsu@email.com,pasangan@email.com`).
2. **Firestore Security Rules**: File `firestore.rules` memastikan hanya user terotentikasi yang terdaftar di koleksi `users` yang dapat membaca dan memodifikasi data dokumen.
3. **Cloudinary Unsigned Upload**: Menjaga kredensial rahasia (API Secret) tetap aman di server tanpa diekspos di frontend.
4. **Offline / Demo Mode Cerdas**: Apabila kredensial Firebase atau Cloudinary belum diisi, aplikasi secara otomatis beralih ke local storage persistence & demo preview sehingga seluruh fitur, modal, dan animasi dapat langsung diuji tanpa crash!

---

## 🚀 Panduan Menjalankan Project

### 1. Install Dependensi
```bash
npm install
```

### 2. Konfigurasi Environment Variables
Salin file `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Lalu lengkapi nilai kredensial Anda:
```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project-id
VITE_FIREBASE_STORAGE_BUCKET=project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=1:...

VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset

VITE_ALLOWED_EMAILS=syamsu@example.com,partner@example.com
```

### 3. Jalankan Development Server
```bash
npm run dev
```
Buka browser pada URL yang ditampilkan (default: `http://localhost:5173`).

### 4. Build untuk Produksi
```bash
npm run build
```
Hasil build produksi optimal tersimpan di folder `dist/`.

### 5. Deploy ke Firebase Hosting
Pastikan Firebase CLI terpasang:
```bash
npm install -g firebase-tools
firebase login
firebase use default
firebase deploy --only hosting,firestore:rules
```

---

## 📱 Build Versi Android (APK)

Aplikasi dibungkus dengan **Capacitor**, jadi kode React yang sama berjalan sebagai aplikasi Android native.

### Prasyarat (sekali saja)
1. **JDK 21** (atau 17+) — disarankan ikut terpasang bersama Android Studio.
2. **Android Studio** (sudah termasuk Android SDK & emulator).
3. Setelah install, buka Android Studio → *More Actions* → *SDK Manager*, pastikan **Android SDK Platform 36** dan **Build-Tools** terpasang.

> `ANDROID_HOME` biasanya otomatis terdeteksi. Jika tidak, set ke `%LOCALAPPDATA%\Android\Sdk`.

> **Di mesin ini** sudah terpasang toolchain portable di `C:\Users\LENOVO\AndroidToolchain` (JDK 21 + Android SDK 36), dan `scripts/build-android.ps1` otomatis memakainya. Tidak perlu install apa pun lagi.

### Perintah harian
```bash
# Build web + sinkronkan ke folder android
npm run android

# Buka project di Android Studio (lalu tekan Run / Build APK)
npm run android:open

# Build APK debug langsung dari terminal (Windows) -> apk/OUR-STORY-debug.apk
npm run android:apk

# Jalankan di emulator/HP yang terhubung
npm run android:run
```

APK debug berada di `android/app/build/outputs/apk/debug/app-debug.apk` dan disalin otomatis ke `apk/OUR-STORY-debug.apk`. Untuk memasang di HP: transfer file APK, aktifkan **Install unknown apps** untuk aplikasi file manager, lalu buka APK tersebut.

### Catatan penting
- **Navigasi Android**: sidebar diganti **bottom navigation** (Beranda, Memories, Timeline, Letters, **Lainnya**). Menu *Lainnya* berisi Open When, Our Firsts, Private Notes, Pengaturan, dan Keluar. Versi web tetap memakai sidebar seperti biasa.
- **Konfigurasi Firebase & Cloudinary** dibaca dari `.env` saat `npm run build`, jadi nilai `VITE_*` ikut tertanam di APK. Ganti `.env` lalu build ulang untuk mengubahnya.
- **appId** ada di `capacitor.config.json` (`com.ourstory.app`). Ubah sebelum publish ke Play Store; package ID tidak bisa diubah setelah rilis.
- **Ikon & splash** dihasilkan dari folder `assets/` (`icon.png`, `icon-foreground.png`, `icon-background.png`, `splash.png`). Regenerate dengan:
  ```bash
  npx capacitor-assets generate --android
  ```
- **APK release** (untuk dibagikan/Play Store) perlu signing key:
  ```bash
  cd android
  ./gradlew assembleRelease   # Windows: gradlew.bat assembleRelease
  ```
  Buat keystore dengan `keytool -genkey -v -keystore ourstory.jks -keyalg RSA -keysize 2048 -validity 10000 -alias ourstory`, lalu daftarkan di `android/app/build.gradle` (bagian `signingConfigs`). **Jangan pernah commit file `.jks`/keystore.**
- Tombol **Back** Android sudah ditangani: kembali ke halaman sebelumnya, dan keluar dari app saat berada di halaman awal.
- Saat dijalankan native, routing otomatis memakai `HashRouter` (URL `#/dashboard`) agar reload/deep-link aman di WebView; di web tetap `BrowserRouter` biasa.

---

*Made with love. Two hearts. One story.* ♡
