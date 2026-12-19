import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  PhoneCall,
  Users,
  Camera,
  Coffee,
  Gift,
  HeartHandshake,
  Award,
  Sparkles,
  Heart,
  Plus,
  Calendar,
  Trash2,
  Pencil,
  Lock,
} from "lucide-react";
import {
  getFirstsMilestones,
  addFirstsMilestone,
  updateFirstsMilestone,
  deleteFirstsMilestone,
} from "../services/firstsService";
import AddFirstModal from "../components/ourFirsts/AddFirstModal";
import FirstLightbox from "../components/ourFirsts/FirstLightbox";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Loading from "../components/ui/Loading";
import { formatDate } from "../utils/date";
import { useToast } from "../context/ToastContext";

const ICONS = {
  MessageCircle: MessageCircle,
  PhoneCall: PhoneCall,
  Users: Users,
  Camera: Camera,
  Coffee: Coffee,
  Gift: Gift,
  HeartHandshake: HeartHandshake,
  Award: Award,
  Sparkles: Sparkles,
  Heart: Heart,
};

export function OurFirsts() {
  const { showToast } = useToast();
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState(null);
  const [selectedMilestone, setSelectedMilestone] = useState(null);

  const fetchMilestones = async () => {
    setLoading(true);
    try {
      const data = await getFirstsMilestones();
      setMilestones(data);
    } catch (err) {
      console.error("Failed to load milestones:", err);
      showToast("Gagal memuat Our Firsts milestones.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMilestones();
  }, []);

  const handleAddMilestone = async (payload) => {
    const created = await addFirstsMilestone(payload);
    setMilestones((prev) =>
      [...prev, created].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      )
    );
  };

  const handleUpdateMilestone = async (id, payload) => {
    await updateFirstsMilestone(id, payload);
    setMilestones((prev) =>
      prev
        .map((m) => (m.id === id ? { ...m, ...payload } : m))
        .sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        )
    );
  };

  const openAddModal = () => {
    setEditingMilestone(null);
    setIsModalOpen(true);
  };

  const openEditModal = (milestone) => {
    setSelectedMilestone(null);
    setEditingMilestone(milestone);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMilestone(null);
  };

  const handleDeleteMilestone = async (id) => {
    try {
      await deleteFirstsMilestone(id);
      setMilestones((prev) => prev.filter((m) => m.id !== id));
      setSelectedMilestone((prev) => (prev?.id === id ? null : prev));
      showToast("Momen berhasil dihapus.", "info");
    } catch (err) {
      console.error("Failed to delete milestone:", err);
      showToast("Gagal menghapus momen.", "error");
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 fade-in min-w-0">
      {/* Header */}
      <div className="page-header">
        <div className="min-w-0">
          <p className="page-eyebrow mb-1.5">Milestones</p>
          <h2 className="page-title">Our Firsts</h2>
          <p className="page-subtitle mt-1.5">
            "Kumpulan momen pertama yang tak akan pernah pudar oleh waktu."
          </p>
        </div>

        <Button onClick={openAddModal} icon={Plus} size="md" className="w-full sm:w-auto">
          Tambah Momen Pertama
        </Button>
      </div>

      {loading ? (
        <Loading text="Mengingat kembali momen pertama kita..." />
      ) : milestones.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="Belum Ada Momen Pertama"
          subtitle="Catat 'First Chat' atau 'First Date' kita di sini ♡"
          actionLabel="Catat Momen Pertama"
          onAction={openAddModal}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {milestones.map((item, idx) => {
            const Icon = ICONS[item.icon] || Heart;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <Card
                  hover
                  onClick={() => setSelectedMilestone(item)}
                  className="p-5 flex flex-col justify-between h-full relative overflow-hidden group cursor-pointer rounded-[24px]"
                >
                  {/* Decorative faint glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-romantic-pink/[0.08] rounded-full blur-3xl group-hover:scale-125 transition-transform duration-[420ms]" />

                  <div>
                    {/* Header item */}
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="icon-soft w-10 h-10 rounded-2xl flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-ink-muted">
                        <Calendar className="w-3 h-3 text-romantic-pinkSoft" />
                        <span>{formatDate(item.date)}</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-base font-semibold text-white group-hover:text-romantic-pinkSoft transition-colors duration-[420ms]">
                      {item.title}
                    </h3>

                    <p className="flex items-center gap-1.5 text-xs text-ink-muted mt-1.5 italic">
                      <Lock className="w-3 h-3 text-romantic-pinkSoft shrink-0" />
                      <span>Detail momen tersegel — buka untuk melihat</span>
                    </p>
                  </div>

                  <div className="pt-3 mt-4">
                    <div className="divider-soft mb-3" />
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-romantic-pinkSoft/90 uppercase tracking-wider font-semibold">
                        Milestone
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditModal(item);
                          }}
                          className="icon-button w-8 h-8 min-w-0 min-h-0 text-ink-muted hover:text-romantic-pinkSoft"
                          title="Edit momen"
                          aria-label="Edit milestone"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteMilestone(item.id);
                          }}
                          className="icon-button w-8 h-8 min-w-0 min-h-0 text-ink-muted hover:text-rose-400"
                          title="Hapus momen"
                          aria-label="Hapus milestone"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <AddFirstModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onFirstAdded={handleAddMilestone}
        editing={editingMilestone}
        onFirstUpdated={handleUpdateMilestone}
      />

      {/* Detail Lightbox */}
      <FirstLightbox
        milestone={selectedMilestone}
        isOpen={Boolean(selectedMilestone)}
        onClose={() => setSelectedMilestone(null)}
        onDelete={handleDeleteMilestone}
        onEdit={openEditModal}
      />
    </div>
  );
}

export default OurFirsts;
