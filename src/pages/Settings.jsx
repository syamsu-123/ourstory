import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Heart,
  Palette,
  Shield,
  LogOut,
  Save,
  RotateCcw,
  Check,
  Music,
  Music2,
  UploadCloud,
  Trash2,
  FileText,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";
import {
  getRelationshipData,
  updateRelationshipData,
} from "../services/relationshipService";
import { resetDemoData } from "../services/localStore";
import { uploadAudioToCloudinary } from "../services/cloudinaryService";
import { SONG_UPDATED_EVENT } from "../components/layout/MusicPlayer";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { APP_NAME, APP_TAGLINE, THEMES, MAX_FILE_SIZE_MB, MAX_SONGS } from "../utils/constants";
import { cleanSongFileName } from "../utils/songUtils";
import { ConfirmDialog } from "../components/ui/Modal";

export function Settings() {
  const { user, updateUserProfile, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Account State
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [savingAccount, setSavingAccount] = useState(false);

  // Relationship State
  const [personA, setPersonA] = useState("Syamsu");
  const [personB, setPersonB] = useState("My Love");
  const [startDate, setStartDate] = useState("2023-11-12");
  const [savingRelationship, setSavingRelationship] = useState(false);

  // Our Song Playlist State
  const [songs, setSongs] = useState([]);
  const [songTitle, setSongTitle] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [savingSong, setSavingSong] = useState(false);
  const [removingIndex, setRemovingIndex] = useState(null);
  const [songLyrics, setSongLyrics] = useState("");
  const [editingLyricsIndex, setEditingLyricsIndex] = useState(null);
  const [lyricsDraft, setLyricsDraft] = useState("");
  const [savingLyrics, setSavingLyrics] = useState(false);

  useEffect(() => {
    async function loadRel() {
      try {
        const data = await getRelationshipData();
        if (data) {
          setPersonA(data.personA || "Syamsu");
          setPersonB(data.personB || "My Love");
          if (data.startDate) {
            setStartDate(data.startDate.split("T")[0]);
          }
          if (Array.isArray(data.songs) && data.songs.length > 0) {
            setSongs(data.songs);
          } else if (data.songUrl) {
            setSongs([
              { title: data.songTitle || "Our Song", url: data.songUrl },
            ]);
          }
        }
      } catch (err) {
        console.error("Load relationship in settings error:", err);
      }
    }
    loadRel();
  }, []);

  const handleSaveAccount = async (e) => {
    e.preventDefault();
    setSavingAccount(true);
    try {
      updateUserProfile({ displayName: displayName.trim(), photoURL: photoURL.trim() });
      showToast("Profil berhasil diperbarui ♡", "success");
    } catch (err) {
      console.error(err);
      showToast("Gagal memperbarui profil.", "error");
    } finally {
      setSavingAccount(false);
    }
  };

  const handleSaveRelationship = async (e) => {
    e.preventDefault();
    setSavingRelationship(true);
    try {
      await updateRelationshipData({
        personA: personA.trim(),
        personB: personB.trim(),
        startDate: new Date(startDate).toISOString(),
      });
      showToast("Informasi hubungan & tanggal jadian berhasil disimpan ♡", "success");
    } catch (err) {
      console.error(err);
      showToast("Gagal memperbarui info hubungan.", "error");
    } finally {
      setSavingRelationship(false);
    }
  };

  const handleResetData = () => {
    if (window.confirm("Muat ulang contoh data kenangan?")) {
      resetDemoData();
      showToast("Data contoh berhasil dimuat ulang.", "info");
      window.location.reload();
    }
  };

  const handleSongFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("audio/")) {
      showToast("File harus berupa audio (mp3/wav/mpeg).", "error");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      showToast(`Ukuran file melebihi ${MAX_FILE_SIZE_MB}MB.`, "error");
      e.target.value = "";
      return;
    }
    setSelectedFile(file);
    setUploadProgress(0);
    setSongTitle(cleanSongFileName(file.name));
  };

  const handleAddSong = async () => {
    if (!selectedFile) {
      showToast("Pilih file lagu terlebih dahulu.", "error");
      return;
    }
    if (songs.length >= MAX_SONGS) {
      showToast(`Maksimal ${MAX_SONGS} lagu. Hapus salah satu dulu.`, "error");
      return;
    }

    setSavingSong(true);
    try {
      const result = await uploadAudioToCloudinary(selectedFile, (p) =>
        setUploadProgress(p)
      );
      const newSong = {
        title: songTitle.trim() || "Our Song",
        url: result.secure_url,
        lyrics: songLyrics.trim() || "",
      };
      const next = [...songs, newSong];

      await updateRelationshipData({ songs: next });

      setSongs(next);
      setSelectedFile(null);
      setSongTitle("");
      setSongLyrics("");
      setUploadProgress(0);
      window.dispatchEvent(new CustomEvent(SONG_UPDATED_EVENT));
      showToast("Lagu berhasil ditambahkan ke playlist ♫", "success");
    } catch (err) {
      console.error(err);
      showToast(err.message || "Gagal menambahkan lagu.", "error");
    } finally {
      setSavingSong(false);
    }
  };

  const handleRemoveSong = async (index) => {
    setRemovingIndex(index);
    try {
      const next = songs.filter((_, i) => i !== index);
      await updateRelationshipData({ songs: next });
      setSongs(next);
      window.dispatchEvent(new CustomEvent(SONG_UPDATED_EVENT));
      showToast("Lagu dihapus dari playlist.", "info");
    } catch (err) {
      console.error(err);
      showToast("Gagal menghapus lagu.", "error");
    } finally {
      setRemovingIndex(null);
    }
  };

  const handleToggleLyricsEdit = (index) => {
    if (editingLyricsIndex === index) {
      setEditingLyricsIndex(null);
      setLyricsDraft("");
      return;
    }
    setLyricsDraft(songs[index]?.lyrics || "");
    setEditingLyricsIndex(index);
  };

  const handleSaveLyrics = async (index) => {
    setSavingLyrics(true);
    try {
      const next = songs.map((song, i) =>
        i === index ? { ...song, lyrics: lyricsDraft.trim() } : song
      );
      await updateRelationshipData({ songs: next });
      setSongs(next);
      setEditingLyricsIndex(null);
      setLyricsDraft("");
      window.dispatchEvent(new CustomEvent(SONG_UPDATED_EVENT));
      showToast("Lirik tersimpan ♫", "success");
    } catch (err) {
      console.error(err);
      showToast(err.message || "Gagal menyimpan lirik.", "error");
    } finally {
      setSavingLyrics(false);
    }
  };

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      setConfirmLogoutOpen(false);
      navigate("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <div className="max-w-4xl mx-auto space-y-8 fade-in min-w-0">
      {/* Header */}
      <div className="min-w-0">
        <p className="page-eyebrow mb-1.5">Preferences</p>
        <h2 className="page-title">Pengaturan Ruang Cerita</h2>
        <p className="page-subtitle mt-1.5 not-italic">
          Sesuaikan profil, tanggal perjalanan, dan preferensi tampilan kita
        </p>
      </div>

      <div className="space-y-6">
        {/* 1. Account Settings */}
        <Card className="p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-5 pb-3">
            <div className="w-9 h-9 rounded-xl icon-soft flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-white">
                Profil Akun Kamu
              </h3>
              <p className="text-xs text-ink-muted">
                Informasi nama yang muncul di ucapan selamat datang dan surat
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveAccount} className="space-y-4 max-w-lg">
            <Input
              label="Email (Terautentikasi)"
              value={user?.email || ""}
              disabled
              helper="Email akun ini terdaftar secara privat."
            />

            <Input
              label="Nama Tampilan / Panggilan"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Contoh: Syamsu"
              required
            />

            <Input
              label="URL Foto Avatar (Opsional)"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="https://..."
            />

            <div className="pt-2">
              <Button type="submit" size="sm" loading={savingAccount} icon={Save}>
                Simpan Profil
              </Button>
            </div>
          </form>
        </Card>

        {/* 2. Relationship Settings */}
        <Card className="p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-5 pb-3">
            <div className="w-9 h-9 rounded-xl icon-soft flex items-center justify-center">
              <Heart className="w-5 h-5 fill-romantic-pink" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-white">
                Informasi Hubungan & Tanggal Mulai
              </h3>
              <p className="text-xs text-ink-muted">
                Mengatur penghitung waktu bersama (Relationship Counter) di Beranda
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveRelationship} className="space-y-4 max-w-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Nama Pasangan A"
                value={personA}
                onChange={(e) => setPersonA(e.target.value)}
                placeholder="Contoh: Syamsu"
                required
              />
              <Input
                label="Nama Pasangan B"
                value={personB}
                onChange={(e) => setPersonB(e.target.value)}
                placeholder="Contoh: My Love"
                required
              />
            </div>

            <Input
              label="Tanggal Resmi Jadian / Mulai Hubungan"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              helper="Penghitung detik kebersamaan akan dihitung secara langsung dari tanggal ini."
            />

            <div className="pt-2">
              <Button
                type="submit"
                size="sm"
                loading={savingRelationship}
                icon={Save}
              >
                Perbarui Tanggal & Nama
              </Button>
            </div>
          </form>
        </Card>

        {/* 3. Our Song Playlist */}
        <Card className="p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-5 pb-3">
            <div className="w-9 h-9 rounded-xl icon-soft flex items-center justify-center">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-white">
                Playlist Lagu Kita
              </h3>
              <p className="text-xs text-ink-muted">
                Unggah hingga {MAX_SONGS} lagu untuk diputar di pemutar bagian atas
              </p>
            </div>
            <span className="ml-auto text-[11px] font-medium px-2.5 py-1 rounded-full pill-soft tabular-nums">
              {songs.length}/{MAX_SONGS}
            </span>
          </div>

          <div className="space-y-4 max-w-xl">
            {/* Daftar lagu */}
            {songs.length === 0 ? (
              <p className="text-xs text-ink-muted rounded-2xl surface-inset px-4 py-3.5">
                Belum ada lagu di playlist. Pilih file mp3 di bawah lalu tekan
                "Tambah Lagu".
              </p>
            ) : (
              <ul className="space-y-2.5">
                {songs.map((song, index) => (
                  <li
                    key={`${song.url}-${index}`}
                    className="rounded-2xl surface-inset p-3 space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex-1 min-w-0 w-full">
                        <p className="text-sm font-medium text-white truncate">
                          {index + 1}. {song.title}
                          {song.lyrics && (
                            <span className="ml-2 text-[10px] font-normal px-1.5 py-0.5 rounded-full pill-soft align-middle">
                              <FileText className="w-2.5 h-2.5 inline mb-0.5" />{" "}
                              Lirik
                            </span>
                          )}
                        </p>
                        <audio
                          controls
                          src={song.url}
                          className="w-full mt-1.5"
                          preload="none"
                        />
                      </div>

                      <div className="flex flex-row sm:flex-col gap-1.5 shrink-0 w-full sm:w-auto">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          icon={FileText}
                          className="flex-1 sm:flex-none"
                          onClick={() => handleToggleLyricsEdit(index)}
                        >
                          Lirik
                        </Button>
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          icon={Trash2}
                          className="flex-1 sm:flex-none"
                          disabled={removingIndex === index}
                          loading={removingIndex === index}
                          onClick={() => handleRemoveSong(index)}
                        >
                          Hapus
                        </Button>
                      </div>
                    </div>

                    {editingLyricsIndex === index && (
                      <div className="space-y-2">
                        <Input
                          as="textarea"
                          label="Lirik Lagu"
                          value={lyricsDraft}
                          onChange={(e) => setLyricsDraft(e.target.value)}
                          placeholder="Tempel lirik di sini... Tampil per baris di bagian atas. Untuk sinkronasi presisi, tulis timestamp tiap baris seperti [00:12.50]Kau adalah bintang"
                          helper="Tanpa timestamp, lirik otomatis dibagi rata sepanjang durasi lagu."
                        />
                        <div className="flex flex-wrap gap-2">
                          <Button
                            type="button"
                            size="sm"
                            icon={Save}
                            loading={savingLyrics}
                            onClick={() => handleSaveLyrics(index)}
                          >
                            Simpan Lirik
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            icon={X}
                            onClick={() => handleToggleLyricsEdit(index)}
                          >
                            Batal
                          </Button>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {/* Tambah lagu baru */}
            <div className="rounded-[24px] surface-organic p-4 space-y-3">
              <p className="text-[11px] uppercase tracking-wider text-ink-muted font-medium">
                Tambah Lagu Baru
              </p>
              <Input
                label="Judul Lagu"
                value={songTitle}
                onChange={(e) => setSongTitle(e.target.value)}
                placeholder="Contoh: Our Song"
                helper="Terisi otomatis dari nama file saat memilih lagu. Bisa kamu ganti sendiri."
                icon={Music2}
              />

              <Input
                as="textarea"
                label="Lirik Lagu (Opsional)"
                value={songLyrics}
                onChange={(e) => setSongLyrics(e.target.value)}
                placeholder="Tempel lirik di sini... Tampil per baris di bagian atas. Untuk sinkronasi presisi, tulis timestamp tiap baris seperti [00:12.50]Kau adalah bintang"
                helper="Tanpa timestamp, lirik otomatis dibagi rata sepanjang durasi lagu."
              />

              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white/[0.05] text-ink-2 hover:text-white hover:bg-white/[0.09] transition-all duration-[350ms] cursor-pointer text-sm shadow-inner-soft">
                  <UploadCloud className="w-4 h-4 text-romantic-pinkSoft" />
                  <span className="max-w-[220px] truncate">
                    {selectedFile ? selectedFile.name : "Pilih File MP3"}
                  </span>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleSongFileChange}
                    className="sr-only"
                  />
                </label>

                {selectedFile && (
                  <span className="text-[11px] text-ink-muted">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                )}

                {uploadProgress > 0 && uploadProgress < 100 && (
                  <span className="text-[11px] text-romantic-pinkSoft">
                    Mengunggah {uploadProgress}%
                  </span>
                )}
              </div>

              <div className="pt-1">
                <Button
                  type="button"
                  size="sm"
                  icon={Save}
                  loading={savingSong}
                  disabled={!selectedFile || songs.length >= MAX_SONGS}
                  onClick={handleAddSong}
                >
                  Tambah Lagu
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* 4. Appearance */}
        <Card className="p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-5 pb-3">
            <div className="w-9 h-9 rounded-xl bg-romantic-purple/10 flex items-center justify-center text-romantic-purple">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-white">
                Tampilan & Tema
              </h3>
              <p className="text-xs text-ink-muted">
                Pilih mode tema yang nyaman di mata
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {THEMES.map((option) => {
              const active = theme === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setTheme(option.key)}
                  aria-pressed={active}
                  className={`p-4 rounded-[24px] text-left transition-all duration-[420ms] ease-organic ${
                    active
                      ? "surface-elevated ring-1 ring-romantic-pink/25"
                      : "bg-white/[0.03] hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl shrink-0 overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${option.preview.surface} 0%, ${option.preview.app} 100%)`,
                        boxShadow: active
                          ? `inset 0 0 0 1.5px ${option.preview.accent}, 0 6px 16px -10px ${option.preview.accent}`
                          : "inset 0 0 0 1px rgba(255,255,255,0.12)",
                      }}
                    >
                      <div
                        className="w-3 h-3 rounded-full m-auto"
                        style={{ background: option.preview.accent }}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white flex items-center gap-2">
                        {option.name}
                        {option.badge && (
                          <span className="text-[10px] font-normal px-1.5 py-0.5 rounded-full pill-soft">
                            {option.badge}
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] text-ink-muted mt-0.5">
                        {option.description}
                      </p>
                    </div>
                    <span
                      className={`ml-auto w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        active ? "bg-romantic-pink/20 text-romantic-pinkSoft" : "bg-white/[0.05] text-transparent"
                      }`}
                    >
                      <Check className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* 5. Security & Data Management */}
        <Card className="p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-5 pb-3">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-300">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-white">
                Keamanan & Sesi
              </h3>
              <p className="text-xs text-ink-muted">
                Kelola sesi masuk dan pemeliharaan ruang privat
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Keluar dari Akun</p>
              <p className="text-xs text-ink-muted mt-0.5">
                Kunci kembali ruang cerita agar tidak dapat diakses orang lain.
              </p>
            </div>
            <Button variant="danger" size="sm" onClick={() => setConfirmLogoutOpen(true)} icon={LogOut}>
              Keluar Sesi
            </Button>
          </div>

          <div className="mt-5 divider-soft" />
          <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Reset Contoh Data (Demo)</p>
              <p className="text-xs text-ink-muted mt-0.5">
                Mengembalikan data contoh kenangan awal jika diperlukan.
              </p>
            </div>
            <Button variant="secondary" size="sm" onClick={handleResetData} icon={RotateCcw}>
              Reset Demo
            </Button>
          </div>
        </Card>

        {/* 6. About */}
        <div className="p-6 rounded-[24px] surface-organic text-center space-y-2">
          <div className="inline-flex items-center justify-center w-9 h-9 rounded-full pill-soft mb-1">
            <Heart className="w-4 h-4 fill-romantic-pink" />
          </div>
          <h4 className="font-serif text-base font-medium text-white tracking-wide">
            {APP_NAME}
          </h4>
          <p className="text-xs text-romantic-pinkSoft italic">
            "{APP_TAGLINE}"
          </p>
          <p className="text-[11px] text-ink-muted pt-1">
            Made with endless love. Private & Sacred space for two hearts.
          </p>
        </div>
      </div>
      </div>

      <ConfirmDialog
        isOpen={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        onConfirm={handleConfirmLogout}
        title="Keluar dari akun?"
        description="Sesi privat ini akan ditutup. Kamu perlu masuk lagi untuk membuka ruang cerita."
        confirmLabel="Ya, keluar"
        loading={loggingOut}
        danger
      />
    </>
  );
}

export default Settings;
