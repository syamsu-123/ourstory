import React, { useState, useRef, useEffect } from "react";
import { UploadCloud, X } from "lucide-react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { validateImageFile } from "../../utils/validation";
import { uploadImageToCloudinary } from "../../services/cloudinaryService";
import { useToast } from "../../context/ToastContext";

const FIRSTS_ICONS = ["MessageCircle", "PhoneCall", "Users", "Camera", "Coffee", "Gift", "HeartHandshake", "Award", "Sparkles", "Heart"];

export function AddFirstModal({ isOpen, onClose, onFirstAdded, editing, onFirstUpdated }) {
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const isEditing = Boolean(editing);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("Heart");
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (editing) {
      setTitle(editing.title || "");
      setDate(editing.date || new Date().toISOString().split("T")[0]);
      setDescription(editing.description || "");
      setIcon(editing.icon || "Heart");
      setSelectedFile(null);
      setImagePreview(editing.photoUrl || null);
    } else {
      setTitle("");
      setDate(new Date().toISOString().split("T")[0]);
      setDescription("");
      setIcon("Heart");
      setSelectedFile(null);
      setImagePreview(null);
    }
    setError("");
  }, [isOpen, editing]);

  const resetForm = () => {
    setTitle("");
    setDate(new Date().toISOString().split("T")[0]);
    setDescription("");
    setIcon("Heart");
    setSelectedFile(null);
    setImagePreview(null);
    setError("");
  };

  const handleClose = () => {
    if (!loading) {
      resetForm();
      onClose();
    }
  };

  const handleFileChange = (e) => {
    setError("");
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Judul momen pertama tidak boleh kosong.");
      return;
    }

    setLoading(true);
    try {
      let photoUrl = editing?.photoUrl || "";
      if (selectedFile) {
        const uploadResult = await uploadImageToCloudinary(selectedFile);
        photoUrl = uploadResult.secure_url;
      }

      const payload = {
        title: title.trim(),
        date: date || new Date().toISOString().split("T")[0],
        description: description.trim(),
        icon,
        photoUrl,
      };

      if (isEditing) {
        await onFirstUpdated(editing.id, payload);
        showToast("Momen pertama berhasil diperbarui ♡", "success");
      } else {
        await onFirstAdded(payload);
        showToast("Momen pertama berhasil diabadikan ♡", "success");
      }
      handleClose();
    } catch (err) {
      console.error("Submit our firsts error:", err);
      setError(err.message || "Gagal menyimpan momen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? "Edit Momen Pertama (Our First)" : "Tambah Momen Pertama (Our First)"}
      subtitle={
        isEditing
          ? "Perbarui detail 'kali pertama' yang berharga dalam lembaran cinta kita"
          : "Catat 'kali pertama' yang berharga dalam lembaran cinta kita"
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
          label="Nama Momen Pertama"
          placeholder="Contoh: First Movie Together"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Tanggal Terjadi"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <div className="w-full space-y-1.5 text-left">
            <label className="field-label">
              Ikon Momen
            </label>
            <select
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="field-base"
            >
              {FIRSTS_ICONS.map((ic) => (
                <option key={ic} value={ic} className="bg-surface">
                  {ic}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Input
          as="textarea"
          label="Kesan & Cerita Singkat"
          placeholder="Apa yang paling kamu ingat dari momen pertama ini?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />

        {/* Photo Upload */}
        <div>
          <label className="field-label mb-1.5">
            Foto Bukti Kenangan (Opsional)
          </label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg,image/png,image/webp,image/jpg"
            className="hidden"
          />

          {imagePreview ? (
            <div className="preview-frame aspect-video">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setImagePreview(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="preview-remove"
                aria-label="Hapus foto"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="upload-dropzone p-4"
            >
              <UploadCloud className="w-5 h-5 text-romantic-pinkSoft mx-auto mb-1.5" />
              <p className="text-xs text-white">Upload foto untuk momen ini</p>
            </div>
          )}
        </div>

        <div className="form-actions">
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Batal
          </Button>
          <Button type="submit" loading={loading}>
            {isEditing ? "Simpan Perubahan" : "Simpan Momen Pertama"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default AddFirstModal;
