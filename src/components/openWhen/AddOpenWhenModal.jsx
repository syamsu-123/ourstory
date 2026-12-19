import React, { useState, useEffect } from "react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

const AVAILABLE_ICONS = ["Heart", "Frown", "Flame", "Moon", "Smile", "Sparkles", "Coffee", "Gift"];

export function AddOpenWhenModal({ isOpen, onClose, onCardAdded, editing, onCardUpdated }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const isEditing = Boolean(editing);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [icon, setIcon] = useState("Heart");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (editing) {
      setTitle(editing.title || "");
      setDescription(editing.description || "");
      setContent(editing.content || "");
      setIcon(editing.icon || "Heart");
    } else {
      setTitle("");
      setDescription("");
      setContent("");
      setIcon("Heart");
    }
    setError("");
  }, [isOpen, editing]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setContent("");
    setIcon("Heart");
    setError("");
  };

  const handleClose = () => {
    if (!loading) {
      resetForm();
      onClose();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("Judul dan pesan tidak boleh kosong.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        content: content.trim(),
        icon,
        authorId: editing?.authorId || user?.displayName || "Syamsu",
      };

      if (isEditing) {
        await onCardUpdated(editing.id, payload);
        showToast("Kartu 'Open When' berhasil diperbarui ♡", "success");
      } else {
        await onCardAdded(payload);
        showToast("Kartu 'Open When' berhasil ditambahkan ♡", "success");
      }
      handleClose();
    } catch (err) {
      console.error("Submit open when error:", err);
      setError(err.message || "Gagal menyimpan kartu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? "Edit Kartu 'Open When'" : "Buat Kartu 'Open When'"}
      subtitle={
        isEditing
          ? "Perbarui kata-kata penguat untuk saat dia sangat membutuhkannya"
          : "Siapkan kata-kata penguat untuk saat dia sangat membutuhkannya"
      }
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        <Input
          label="Judul Kartu"
          placeholder="Contoh: Open when you're overwhelmed"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <Input
          label="Deskripsi Singkat"
          placeholder="Contoh: Saat beban terasa berat dan butuh pengingat bahwa kamu hebat."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="w-full space-y-1.5 text-left">
          <label className="field-label">
            Pilih Ikon Kartu
          </label>
          <select
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            className="field-base"
          >
            {AVAILABLE_ICONS.map((ic) => (
              <option key={ic} value={ic} className="bg-surface">
                {ic}
              </option>
            ))}
          </select>
        </div>

        <Input
          as="textarea"
          label="Isi Pesan Surat"
          placeholder="Tuliskan kata-kata penghibur, doa, atau lelucon yang bisa mengembalikan senyumnya..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
          required
        />

        <div className="form-actions">
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Batal
          </Button>
          <Button type="submit" loading={loading}>
            {isEditing ? "Simpan Perubahan" : "Simpan Kartu"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default AddOpenWhenModal;
