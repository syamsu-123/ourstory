import React, { useState, useEffect } from "react";
import { Plus, Mail, Calendar, ArrowRight, Lock } from "lucide-react";
import {
  getLetters,
  addLetter,
  updateLetter,
  deleteLetter,
} from "../services/letterService";
import EnvelopeView from "../components/letters/EnvelopeView";
import WriteLetterModal from "../components/letters/WriteLetterModal";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import Loading from "../components/ui/Loading";
import { formatDate } from "../utils/date";
import { useToast } from "../context/ToastContext";

export function Letters() {
  const { showToast } = useToast();
  const [letters, setLetters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLetter, setEditingLetter] = useState(null);

  const fetchLetters = async () => {
    setLoading(true);
    try {
      const data = await getLetters();
      setLetters(data);
      if (data.length > 0 && !selectedLetter) {
        setSelectedLetter(data[0]);
      }
    } catch (err) {
      console.error("Failed to load letters:", err);
      showToast("Gagal memuat surat digital.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLetters();
  }, []);

  const handleAddLetter = async (payload) => {
    const created = await addLetter(payload);
    setLetters((prev) => [created, ...prev]);
    setSelectedLetter(created);
  };

  const handleUpdateLetter = async (id, payload) => {
    await updateLetter(id, payload);
    setLetters((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...payload } : l))
    );
    setSelectedLetter((prev) => (prev?.id === id ? { ...prev, ...payload } : prev));
  };

  const openAddModal = () => {
    setEditingLetter(null);
    setIsModalOpen(true);
  };

  const openEditModal = (letter) => {
    setEditingLetter(letter);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingLetter(null);
  };

  const handleDeleteLetter = async (id) => {
    try {
      await deleteLetter(id);
      setLetters((prev) => {
        const next = prev.filter((l) => l.id !== id);
        if (selectedLetter?.id === id) {
          setSelectedLetter(next[0] || null);
        }
        return next;
      });
      showToast("Surat telah dihapus.", "info");
    } catch (err) {
      console.error("Failed to delete letter:", err);
      showToast("Gagal menghapus surat.", "error");
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 fade-in min-w-0">
      {/* Header */}
      <div className="page-header">
        <div className="min-w-0">
          <p className="page-eyebrow mb-1.5">Love Letters</p>
          <h2 className="page-title">Surat Digital</h2>
          <p className="page-subtitle mt-1.5">
            "Kata-kata yang terukir abadi hanya untukmu."
          </p>
        </div>

        <Button onClick={openAddModal} icon={Plus} size="md" className="w-full sm:w-auto">
          Tulis Surat Baru
        </Button>
      </div>

      {loading ? (
        <Loading text="Mengumpulkan surat-surat cinta..." />
      ) : letters.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="Belum Ada Surat"
          subtitle="Tuliskan surat cinta pertamamu untuk disimpan di kotak surat ini ♡"
          actionLabel="Tulis Surat Pertama"
          onAction={openAddModal}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:min-h-[500px]">
          {/* Left Column: Letter list (4 cols) */}
          <div className="lg:col-span-5 space-y-3 lg:max-h-[70vh] lg:overflow-y-auto lg:overscroll-contain lg:pr-1 min-w-0">
            {letters.map((letter) => {
              const isSelected = selectedLetter?.id === letter.id;
              return (
                <div
                  key={letter.id}
                  onClick={() => setSelectedLetter(letter)}
                  className={`p-4 sm:p-5 rounded-[22px] cursor-pointer transition-all duration-[420ms] ease-organic ${
                    isSelected
                      ? "surface-elevated ring-1 ring-romantic-pink/20"
                      : "surface-inset hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-ink-muted mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-romantic-pinkSoft" />
                      {formatDate(letter.date)}
                    </span>
                    <span className="text-[10px] text-romantic-pinkSoft font-medium">
                      Untuk {letter.recipientId || "kamu"}
                    </span>
                  </div>

                  <h4 className="font-serif text-base font-medium text-white line-clamp-1">
                    {letter.title}
                  </h4>

                  <p className="flex items-center gap-1.5 text-xs text-ink-muted mt-1.5 italic">
                    <Lock className="w-3 h-3 text-romantic-pinkSoft shrink-0" />
                    <span>Isi surat tersegel — buka untuk membaca</span>
                  </p>

                  <div className="mt-3 flex items-center justify-between text-[11px]">
                    <span className="text-ink-muted">
                      Oleh: {letter.authorId || "Syamsu"}
                    </span>
                    <span className="flex items-center gap-1 text-romantic-pinkSoft font-medium">
                      Buka surat <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Envelope / Reader (7 cols) */}
          <div className="lg:col-span-7">
            <EnvelopeView
              letter={selectedLetter}
              onDelete={handleDeleteLetter}
              onEdit={openEditModal}
            />
          </div>
        </div>
      )}

      {/* Modal */}
      <WriteLetterModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onLetterSent={handleAddLetter}
        editing={editingLetter}
        onLetterUpdated={handleUpdateLetter}
      />
    </div>
  );
}

export default Letters;
