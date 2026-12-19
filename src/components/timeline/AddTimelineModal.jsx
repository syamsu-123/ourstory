import React, { useState, useRef, useEffect } from "react";
import { UploadCloud, X } from "lucide-react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { validateImageFile } from "../../utils/validation";
import { uploadImageToCloudinary } from "../../services/cloudinaryService";
import { useToast } from "../../context/ToastContext";

const getToday = () => new Date().toISOString().split("T")[0];

export function AddTimelineModal({
  isOpen,
  onClose,
  onEventAdded,
  onEventUpdated,
  event,
}) {
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const isEditing = Boolean(event);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getToday);
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageRemoved, setImageRemoved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Prefill the form whenever the modal opens, in create or edit mode.
  useEffect(() => {
    if (!isOpen) return;

    if (event) {
      setTitle(event.title || "");
      setDate(event.date || getToday());
      setDescription(event.description || "");
      setImagePreview(event.imageUrl || null);
    } else {
      setTitle("");
      setDate(getToday());
      setDescription("");
      setImagePreview(null);
    }

    setSelectedFile(null);
    setImageRemoved(false);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [isOpen, event]);

  const handleClose = () => {
    if (!loading) {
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
    setImageRemoved(false);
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
      setError("Judul bab perjalanan tidak boleh kosong.");
      return;
    }

    setLoading(true);
    try {
      // Keep the existing photo unless a new one is picked or the user clears it.
      let imageUrl = imageRemoved ? "" : event?.imageUrl || "";
      if (selectedFile) {
        const uploadResult = await uploadImageToCloudinary(selectedFile);
        imageUrl = uploadResult.secure_url;
      }

      const eventPayload = {
        title: title.trim(),
        date: date || getToday(),
        description: description.trim(),
        imageUrl,
      };

      if (isEditing) {
        await onEventUpdated(event.id, eventPayload);
        showToast("Bab berhasil diperbarui ♡", "success");
      } else {
        await onEventAdded(eventPayload);
        showToast("Bab baru berhasil ditambahkan ke timeline ♡", "success");
      }
      handleClose();
    } catch (err) {
      console.error("Submit timeline event error:", err);
      setError(err.message || "Gagal menyimpan bab timeline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? "Edit Bab Perjalanan" : "Tambah Bab Perjalanan"}
      subtitle="Catat momen penting yang membentuk cerita cinta kita"
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        <Input
          label="Judul Milestone / Bab"
          placeholder="Contoh: She Said Yes ♡"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <Input
          label="Tanggal Terjadi"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <Input
          as="textarea"
          label="Kisah di Balik Bab Ini"
          placeholder="Tuliskan cerita singkat tentang apa yang kita rasakan di momen tersebut..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />

        {/* Optional Image */}
        <div>
          <label className="field-label mb-1.5">
            Foto Pendukung (Opsional)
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
                  setImageRemoved(true);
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
              <p className="text-xs text-white">Upload foto untuk bab ini</p>
            </div>
          )}
        </div>

        <div className="form-actions">
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Batal
          </Button>
          <Button type="submit" loading={loading}>
            {isEditing ? "Perbarui Timeline" : "Simpan ke Timeline"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default AddTimelineModal;
