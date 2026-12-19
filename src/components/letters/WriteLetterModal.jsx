import React, { useState, useEffect } from "react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export function WriteLetterModal({ isOpen, onClose, onLetterSent, editing, onLetterUpdated }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const isEditing = Boolean(editing);

  const [title, setTitle] = useState("");
  const [recipient, setRecipient] = useState("My Love");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (editing) {
      setTitle(editing.title || "");
      setRecipient(editing.recipientId || "My Love");
      setDate(editing.date || new Date().toISOString().split("T")[0]);
      setContent(editing.content || "");
    } else {
      setTitle("");
      setRecipient("My Love");
      setDate(new Date().toISOString().split("T")[0]);
      setContent("");
    }
    setError("");
  }, [isOpen, editing]);

  const resetForm = () => {
    setTitle("");
    setRecipient("My Love");
    setDate(new Date().toISOString().split("T")[0]);
    setContent("");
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

    if (!title.trim()) {
      setError("Judul surat tidak boleh kosong.");
      return;
    }

    if (!content.trim()) {
      setError("Isi surat tidak boleh kosong.");
      return;
    }

    setLoading(true);
    try {
      const letterPayload = {
        title: title.trim(),
        recipientId: recipient.trim(),
        authorId: editing?.authorId || user?.displayName || "Syamsu",
        date: date || new Date().toISOString().split("T")[0],
        content: content.trim(),
        isPrivate: editing?.isPrivate || false,
      };

      if (isEditing) {
        await onLetterUpdated(editing.id, letterPayload);
        showToast("Surat digital berhasil diperbarui ♡", "success");
      } else {
        await onLetterSent(letterPayload);
        showToast("Surat digital berhasil disegel dan disimpan ♡", "success");
      }
      handleClose();
    } catch (err) {
      console.error("Submit letter error:", err);
      setError(err.message || "Gagal menyimpan surat.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? "Edit Surat Digital" : "Tulis Surat Digital"}
      subtitle={
        isEditing
          ? "Perbarui kata-kata tulus dari lubuk hatimu"
          : "Tuliskan kata-kata yang tulus dari lubuk hatimu"
      }
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        <Input
          label="Judul Surat"
          placeholder="Contoh: Letter #004: Untuk Kamu yang Selalu Kucintai"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Untuk (Penerima)"
            placeholder="Contoh: My Love"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          />
          <Input
            label="Tanggal Surat"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <Input
          as="textarea"
          label="Isi Surat"
          placeholder="Tuliskan semua yang ada di hatimu... Jangan khawatirkan panjangnya, setiap kata berharga."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={7}
          required
        />

        <div className="form-actions">
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Batal
          </Button>
          <Button type="submit" loading={loading}>
            {isEditing ? "Simpan Perubahan" : "Segel & Simpan Surat"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default WriteLetterModal;
