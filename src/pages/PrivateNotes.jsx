import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Edit3, Trash2, Calendar, Tag } from "lucide-react";
import {
  getPrivateNotes,
  addPrivateNote,
  updatePrivateNote,
  deletePrivateNote,
} from "../services/privateNotesService";
import { NOTE_CATEGORIES } from "../utils/constants";
import { formatDate } from "../utils/date";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Loading from "../components/ui/Loading";
import NoteLightbox from "../components/notes/NoteLightbox";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

export function PrivateNotes() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedNote, setSelectedNote] = useState(null);

  // Modal / Editor State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("things-i-like");
  const [content, setContent] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const data = await getPrivateNotes();
      setNotes(data);
    } catch (err) {
      console.error("Failed to load private notes:", err);
      showToast("Gagal memuat catatan pribadi.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const openCreateModal = () => {
    setEditingNote(null);
    setTitle("");
    setCategory("things-i-like");
    setContent("");
    setDate(new Date().toISOString().split("T")[0]);
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setCategory(note.category || "random-thoughts");
    setContent(note.content);
    setDate(note.date || new Date().toISOString().split("T")[0]);
    setError("");
    setIsModalOpen(true);
  };

  const handleSaveNote = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("Judul dan isi catatan tidak boleh kosong.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        category,
        content: content.trim(),
        date: date || new Date().toISOString().split("T")[0],
        authorId: user?.displayName || "Syamsu",
      };

      if (editingNote) {
        await updatePrivateNote(editingNote.id, payload);
        const updated = { ...editingNote, ...payload };
        setNotes((prev) =>
          prev.map((n) => (n.id === editingNote.id ? updated : n))
        );
        setSelectedNote((prev) =>
          prev && prev.id === editingNote.id ? updated : prev
        );
        showToast("Catatan berhasil diperbarui ♡", "success");
      } else {
        const created = await addPrivateNote(payload);
        setNotes((prev) => [created, ...prev]);
        showToast("Catatan baru tersimpan rapi ♡", "success");
      }

      setIsModalOpen(false);
    } catch (err) {
      console.error("Save note error:", err);
      setError(err.message || "Gagal menyimpan catatan.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePrivateNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      setSelectedNote((prev) => (prev && prev.id === id ? null : prev));
      showToast("Catatan telah dihapus.", "info");
    } catch (err) {
      console.error("Delete note error:", err);
      showToast("Gagal menghapus catatan.", "error");
    }
  };

  const handleOpenEdit = (note) => {
    setSelectedNote(null);
    openEditModal(note);
  };

  const filteredNotes =
    selectedCategory === "all"
      ? notes
      : notes.filter((n) => n.category === selectedCategory);

  const getCategoryLabel = (catId) => {
    const found = NOTE_CATEGORIES.find((c) => c.id === catId);
    return found ? found.label : "Catatan";
  };

  return (
    <div className="space-y-6 sm:space-y-8 fade-in min-w-0">
      {/* Header */}
      <div className="page-header">
        <div className="min-w-0">
          <p className="page-eyebrow mb-1.5">Little Things</p>
          <h2 className="page-title">Private Notes</h2>
          <p className="page-subtitle mt-1.5">
            "Hal-hal kecil yang ingin selalu kita simpan dan ingat."
          </p>
        </div>

        <Button onClick={openCreateModal} icon={Plus} size="md" className="w-full sm:w-auto">
          Buat Catatan Baru
        </Button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {NOTE_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-[380ms] ease-organic ${
                isSelected ? "pill-soft" : "pill-idle"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Notes Grid */}
      {loading ? (
        <Loading text="Membuka buku catatan pribadi..." />
      ) : filteredNotes.length === 0 ? (
        <EmptyState
          icon={Edit3}
          title="Belum Ada Catatan di Kategori Ini"
          subtitle="Tuliskan daftar hal manis, ide liburan, atau unek-unek kecil di sini ♡"
          actionLabel="Tulis Catatan Baru"
          onAction={openCreateModal}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNotes.map((note, idx) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <Card
                hover
                onClick={() => setSelectedNote(note)}
                className="p-5 sm:p-6 flex flex-col justify-between h-full group rounded-[24px]"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full pill-soft">
                      <Tag className="w-3 h-3" />
                      <span>{getCategoryLabel(note.category)}</span>
                    </span>
                    <span className="flex items-center gap-1 text-ink-muted">
                      <Calendar className="w-3 h-3 text-romantic-pinkSoft" />
                      {formatDate(note.date)}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-white group-hover:text-romantic-pinkSoft transition-colors duration-[420ms] mb-2">
                    {note.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-2/80 leading-relaxed whitespace-pre-line font-light line-clamp-6">
                    {note.content}
                  </p>
                </div>

                <div className="pt-4 mt-4">
                  <div className="divider-soft mb-3" />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] text-ink-muted">
                      Penulis: {note.authorId || "Syamsu"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenEdit(note);
                        }}
                        className="icon-button w-8 h-8 min-w-0 min-h-0"
                        title="Edit catatan"
                        aria-label="Edit catatan"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(note.id);
                        }}
                        className="icon-button w-8 h-8 min-w-0 min-h-0 text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/10"
                        title="Hapus catatan"
                        aria-label="Hapus catatan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => !saving && setIsModalOpen(false)}
        title={editingNote ? "Edit Catatan Pribadi" : "Buat Catatan Pribadi"}
        subtitle="Simpan hal-hal manis dan rencana indah kita bersama"
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSaveNote} className="space-y-4">
          {error && (
            <div className="form-error">{error}</div>
          )}

          <Input
            label="Judul Catatan"
            placeholder="Contoh: Rencana Liburan Akhir Tahun"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="w-full space-y-1.5">
              <label className="field-label">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="field-base"
              >
                {NOTE_CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-surface">
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Tanggal"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <Input
            as="textarea"
            label="Isi Catatan"
            placeholder="Tuliskan catatan, daftar keinginan, atau pesan kecil..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            required
          />

          <div className="form-actions">
            <Button
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              disabled={saving}
            >
              Batal
            </Button>
            <Button type="submit" loading={saving}>
              {editingNote ? "Perbarui Catatan" : "Simpan Catatan"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Note Detail Lightbox */}
      <NoteLightbox
        note={
          selectedNote
            ? { ...selectedNote, categoryLabel: getCategoryLabel(selectedNote.category) }
            : null
        }
        isOpen={Boolean(selectedNote)}
        onClose={() => setSelectedNote(null)}
        onDelete={handleDelete}
        onEdit={handleOpenEdit}
      />
    </div>
  );
}

export default PrivateNotes;
