import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Frown,
  Flame,
  Moon,
  Smile,
  Sparkles,
  ArrowRight,
  Plus,
  Coffee,
  Gift,
} from "lucide-react";
import {
  getOpenWhenCards,
  addOpenWhenCard,
  updateOpenWhenCard,
  deleteOpenWhenCard,
} from "../services/openWhenService";
import OpenWhenModal from "../components/openWhen/OpenWhenModal";
import AddOpenWhenModal from "../components/openWhen/AddOpenWhenModal";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Loading from "../components/ui/Loading";
import { useToast } from "../context/ToastContext";

const ICON_MAP = {
  Heart: Heart,
  Frown: Frown,
  Flame: Flame,
  Moon: Moon,
  Smile: Smile,
  Sparkles: Sparkles,
  Coffee: Coffee,
  Gift: Gift,
};

export function OpenWhen() {
  const { showToast } = useToast();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCard, setSelectedCard] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState(null);

  const fetchCards = async () => {
    setLoading(true);
    try {
      const data = await getOpenWhenCards();
      setCards(data);
    } catch (err) {
      console.error("Failed to load open when cards:", err);
      showToast("Gagal memuat kartu Open When.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const handleAddCard = async (payload) => {
    const created = await addOpenWhenCard(payload);
    setCards((prev) => [...prev, created]);
  };

  const handleUpdateCard = async (id, payload) => {
    await updateOpenWhenCard(id, payload);
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...payload } : c))
    );
  };

  const openAddModal = () => {
    setEditingCard(null);
    setIsAddModalOpen(true);
  };

  const openEditModal = (card) => {
    setSelectedCard(null);
    setEditingCard(card);
    setIsAddModalOpen(true);
  };

  const closeModal = () => {
    setIsAddModalOpen(false);
    setEditingCard(null);
  };

  const handleDeleteCard = async (id) => {
    try {
      await deleteOpenWhenCard(id);
      setCards((prev) => prev.filter((c) => c.id !== id));
      setSelectedCard(null);
      showToast("Kartu telah dihapus.", "info");
    } catch (err) {
      console.error("Failed to delete card:", err);
      showToast("Gagal menghapus kartu.", "error");
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 fade-in min-w-0">
      {/* Header */}
      <div className="page-header">
        <div className="min-w-0">
          <p className="page-eyebrow mb-1.5">For Every Moment</p>
          <h2 className="page-title">Open When...</h2>
          <p className="page-subtitle mt-1.5">
            "Untuk momen-momen saat kata-kata paling berarti bagimu."
          </p>
        </div>

        <Button onClick={openAddModal} icon={Plus} size="md" className="w-full sm:w-auto">
          Tambah Kartu Baru
        </Button>
      </div>

      {loading ? (
        <Loading text="Menyiapkan kartu-kartu pelipur lara..." />
      ) : cards.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Belum Ada Kartu Open When"
          subtitle="Buat kartu pesan pertama untuk dibuka di momen tertentu ♡"
          actionLabel="Tambah Kartu Pertama"
          onAction={openAddModal}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, idx) => {
            const Icon = ICON_MAP[card.icon] || Heart;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Card
                  hover
                  onClick={() => setSelectedCard(card)}
                  className="p-5 sm:p-6 flex flex-col justify-between h-full relative overflow-hidden group cursor-pointer rounded-[24px]"
                >
                  {/* Subtle pink glow top right */}
                  <div className="absolute top-0 right-0 w-28 h-28 bg-romantic-pink/[0.09] rounded-full blur-3xl group-hover:scale-125 transition-transform duration-[420ms]" />

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="icon-soft w-11 h-11 rounded-2xl flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="p-2 rounded-full text-ink-muted group-hover:text-romantic-pinkSoft group-hover:translate-x-1 transition-all duration-[420ms] ease-organic">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-medium text-white group-hover:text-romantic-pinkSoft transition-colors duration-[420ms]">
                      {card.title}
                    </h3>

                    {card.description && (
                      <p className="text-xs text-ink-muted mt-1.5 line-clamp-2 leading-relaxed">
                        {card.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 mt-5">
                    <div className="divider-soft mb-3" />
                    <div className="flex items-center justify-between text-[11px] text-ink-muted">
                      <span>Buka saat kamu membutuhkannya</span>
                      <span className="text-romantic-pinkSoft opacity-0 group-hover:opacity-100 transition-opacity duration-[420ms]">
                        ♡
                      </span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Reader Modal */}
      <OpenWhenModal
        card={selectedCard}
        isOpen={Boolean(selectedCard)}
        onClose={() => setSelectedCard(null)}
        onDelete={handleDeleteCard}
        onEdit={openEditModal}
      />

      {/* Add / Edit Modal */}
      <AddOpenWhenModal
        isOpen={isAddModalOpen}
        onClose={closeModal}
        onCardAdded={handleAddCard}
        editing={editingCard}
        onCardUpdated={handleUpdateCard}
      />
    </div>
  );
}

export default OpenWhen;
