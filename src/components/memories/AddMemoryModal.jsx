import React, { useState, useRef, useEffect } from "react";
import { UploadCloud, X } from "lucide-react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { validateImageFile } from "../../utils/validation";
import { uploadImageToCloudinary } from "../../services/cloudinaryService";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export function AddMemoryModal({ isOpen, onClose, onMemoryAdded, editing, onMemoryUpdated }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const isEditing = Boolean(editing);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [location, setLocation] = useState("");
  const [caption, setCaption] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (editing) {
      setTitle(editing.title || "");
      setDate(editing.date || new Date().toISOString().split("T")[0]);
      setLocation(editing.location || "");
      setCaption(editing.caption || "");
      setSelectedFile(null);
      setImagePreview(editing.imageUrl || null);
    } else {
      setTitle("");
      setDate(new Date().toISOString().split("T")[0]);
      setLocation("");
      setCaption("");
      setSelectedFile(null);
      setImagePreview(null);
    }
    setError("");
  }, [isOpen, editing]);

  const resetForm = () => {
    setTitle("");
    setDate(new Date().toISOString().split("T")[0]);
    setLocation("");
    setCaption("");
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
      setError("Judul kenangan tidak boleh kosong.");
      return;
    }

    if (!selectedFile && !isEditing) {
      setError("Harap pilih satu foto kenangan.");
      return;
    }

    setLoading(true);
    try {
      // 1. Upload to Cloudinary if a new file was chosen
      let imageUrl = editing?.imageUrl || "";
      let publicId = editing?.publicId || "";

      if (selectedFile) {
        const uploadResult = await uploadImageToCloudinary(selectedFile);
        imageUrl = uploadResult.secure_url;
        publicId = uploadResult.public_id;
      }

      // 2. Prepare payload
      const memoryPayload = {
        title: title.trim(),
        date: date || new Date().toISOString().split("T")[0],
        location: location.trim(),
        caption: caption.trim(),
        imageUrl,
        publicId,
        createdBy: editing?.createdBy || user?.displayName || "Partner",
        isFavorite: editing?.isFavorite || false,
      };

      if (isEditing) {
        await onMemoryUpdated(editing.id, memoryPayload);
        showToast("Kenangan berhasil diperbarui ♡", "success");
      } else {
        await onMemoryAdded(memoryPayload);
        showToast("Kenangan manis berhasil disimpan ♡", "success");
      }
      handleClose();
    } catch (err) {
      console.error("Submit memory error:", err);
      setError(err.message || "Gagal menyimpan kenangan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? "Edit Kenangan" : "Tambah Kenangan Baru"}
      subtitle={
        isEditing
          ? "Perbarui detail momen berharga yang tak ingin kamu lupakan"
          : "Abadikan momen berharga yang tak ingin kamu lupakan"
      }
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        {/* Image Upload Area */}
        <div>
          <label className="field-label mb-1.5">
            Foto Kenangan
          </label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg,image/png,image/webp,image/jpg"
            className="hidden"
          />

          {imagePreview ? (
            <div className="preview-frame aspect-[16/9] group">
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
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="upload-dropzone p-6"
            >
              <div className="icon-soft w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-2.5">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-xs text-white font-medium">
                Klik untuk memilih foto kenangan
              </p>
              <p className="text-[11px] text-ink-muted mt-1">
                Format: JPG, PNG, atau WebP (Maks. 10MB)
              </p>
            </div>
          )}
        </div>

        <Input
          label="Judul Kenangan"
          placeholder="Contoh: Kencan Pertama di Sore Hari"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Tanggal Momen"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <Input
            label="Lokasi (Opsional)"
            placeholder="Contoh: Pantai Kuta, Bali"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <Input
          as="textarea"
          label="Cerita / Catatan Manis"
          placeholder="Ceritakan perasaanmu atau hal lucu yang terjadi di momen ini..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          rows={3}
        />

        <div className="form-actions">
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={loading}
          >
            Batal
          </Button>
          <Button
            type="submit"
            loading={loading}
          >
            {isEditing ? "Simpan Perubahan" : "Simpan Kenangan"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default AddMemoryModal;
