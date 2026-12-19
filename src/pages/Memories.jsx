import React, { useState, useEffect } from "react";
import { Plus, Image as ImageIcon, Heart } from "lucide-react";
import {
  getMemories,
  addMemory,
  updateMemory,
  deleteMemory,
  toggleFavorite,
} from "../services/memoryService";
import MemoryCard from "../components/memories/MemoryCard";
import MemoryLightbox from "../components/memories/MemoryLightbox";
import AddMemoryModal from "../components/memories/AddMemoryModal";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import { SkeletonGrid } from "../components/ui/Loading";
import { useToast } from "../context/ToastContext";

export function Memories() {
  const { showToast } = useToast();
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterFavorite, setFilterFavorite] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMemory, setEditingMemory] = useState(null);

  const fetchMemories = async () => {
    setLoading(true);
    try {
      const data = await getMemories();
      setMemories(data);
    } catch (err) {
      console.error("Failed to load memories:", err);
      showToast("Gagal memuat galeri kenangan.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMemories();
  }, []);

  const handleAddMemory = async (payload) => {
    const created = await addMemory(payload);
    setMemories((prev) => [created, ...prev]);
  };

  const handleUpdateMemory = async (id, payload) => {
    await updateMemory(id, payload);
    setMemories((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...payload } : m))
    );
    setSelectedMemory((prev) => (prev?.id === id ? { ...prev, ...payload } : prev));
  };

  const openAddModal = () => {
    setEditingMemory(null);
    setIsModalOpen(true);
  };

  const openEditModal = (memory) => {
    setSelectedMemory(null);
    setEditingMemory(memory);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMemory(null);
  };

  const handleDeleteMemory = async (id) => {
    try {
      await deleteMemory(id);
      setMemories((prev) => prev.filter((m) => m.id !== id));
      setSelectedMemory(null);
      showToast("Kenangan telah dihapus.", "info");
    } catch (err) {
      console.error("Failed to delete memory:", err);
      showToast("Gagal menghapus kenangan.", "error");
    }
  };

  const handleToggleFavorite = async (id, currentStatus) => {
    try {
      await toggleFavorite(id, currentStatus);
      setMemories((prev) =>
        prev.map((m) => (m.id === id ? { ...m, isFavorite: !currentStatus } : m))
      );
      if (selectedMemory && selectedMemory.id === id) {
        setSelectedMemory((prev) => ({ ...prev, isFavorite: !currentStatus }));
      }
    } catch (err) {
      console.error("Failed to update favorite:", err);
    }
  };

  const displayedMemories = filterFavorite
    ? memories.filter((m) => m.isFavorite)
    : memories;

  return (
    <div className="space-y-6 sm:space-y-8 fade-in min-w-0">
      {/* Header */}
      <div className="page-header">
        <div className="min-w-0">
          <p className="page-eyebrow mb-1.5">Gallery</p>
          <h2 className="page-title">Memories</h2>
          <p className="page-subtitle mt-1.5">
            "Setiap foto punya cerita, setiap cerita punya arti."
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Favorite filter toggle */}
          <button
            onClick={() => setFilterFavorite(!filterFavorite)}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-[380ms] ease-organic min-h-[42px] ${
              filterFavorite ? "pill-soft" : "pill-idle"
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                filterFavorite ? "fill-romantic-pink text-romantic-pink" : ""
              }`}
            />
            <span>Favorit ({memories.filter((m) => m.isFavorite).length})</span>
          </button>

          <Button
            onClick={openAddModal}
            icon={Plus}
            size="md"
            className="w-full sm:w-auto"
          >
            Tambah Memory
          </Button>
        </div>
      </div>

      {/* Grid or Skeleton */}
      {loading ? (
        <SkeletonGrid count={6} />
      ) : displayedMemories.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title={
            filterFavorite
              ? "Belum ada foto favorit."
              : "Belum ada memory."
          }
          subtitle={
            filterFavorite
              ? "Tandai kenangan dengan ikon hati untuk menyimpannya di sini ♡"
              : "Every story starts with a first moment. ♡"
          }
          actionLabel={filterFavorite ? undefined : "Tambah Memory Pertama"}
          onAction={filterFavorite ? undefined : openAddModal}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {displayedMemories.map((memory) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              onClick={setSelectedMemory}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}

      {/* Lightbox */}
      <MemoryLightbox
        memory={selectedMemory}
        isOpen={Boolean(selectedMemory)}
        onClose={() => setSelectedMemory(null)}
        onDelete={handleDeleteMemory}
        onToggleFavorite={handleToggleFavorite}
        onEdit={openEditModal}
      />

      {/* Add / Edit Memory Modal */}
      <AddMemoryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onMemoryAdded={handleAddMemory}
        editing={editingMemory}
        onMemoryUpdated={handleUpdateMemory}
      />
    </div>
  );
}

export default Memories;
