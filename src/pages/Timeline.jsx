import React, { useState, useEffect } from "react";
import { Plus, Clock } from "lucide-react";
import {
  getTimelineEvents,
  addTimelineEvent,
  updateTimelineEvent,
  deleteTimelineEvent,
} from "../services/timelineService";
import TimelineItem from "../components/timeline/TimelineItem";
import AddTimelineModal from "../components/timeline/AddTimelineModal";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import Loading from "../components/ui/Loading";
import { useToast } from "../context/ToastContext";

export function Timeline() {
  const { showToast } = useToast();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const fetchTimeline = async () => {
    setLoading(true);
    try {
      const data = await getTimelineEvents();
      setEvents(data);
    } catch (err) {
      console.error("Failed to load timeline:", err);
      showToast("Gagal memuat timeline perjalanan.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimeline();
  }, []);

  const openCreateModal = () => {
    setEditingEvent(null);
    setIsModalOpen(true);
  };

  const openEditModal = (event) => {
    setEditingEvent(event);
    setIsModalOpen(true);
  };

  const handleAddEvent = async (payload) => {
    const created = await addTimelineEvent(payload);
    setEvents((prev) =>
      [...prev, created].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      )
    );
  };

  const handleUpdateEvent = async (id, payload) => {
    await updateTimelineEvent(id, payload);
    setEvents((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, ...payload } : item))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    );
  };

  const handleDeleteEvent = async (id) => {
    try {
      await deleteTimelineEvent(id);
      setEvents((prev) => prev.filter((item) => item.id !== id));
      showToast("Bab milestone telah dihapus.", "info");
    } catch (err) {
      console.error("Failed to delete timeline event:", err);
      showToast("Gagal menghapus bab.", "error");
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto fade-in min-w-0">
      {/* Header */}
      <div className="page-header">
        <div className="min-w-0">
          <p className="page-eyebrow mb-1.5">Our Journey</p>
          <h2 className="page-title">Our Timeline</h2>
          <p className="page-subtitle mt-1.5">
            "Setiap bab berharga dalam perjalanan kita berdua."
          </p>
        </div>

        <Button onClick={openCreateModal} icon={Plus} size="md" className="w-full sm:w-auto">
          Tambah Milestone
        </Button>
      </div>

      {/* Timeline Section */}
      {loading ? (
        <Loading text="Menyusun alur cerita kita..." />
      ) : events.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="Timeline Masih Kosong"
          subtitle="Tuliskan bab pertama dari kisah kita berdua di sini ♡"
          actionLabel="Tambah Milestone Pertama"
          onAction={openCreateModal}
        />
      ) : (
        <div className="relative pt-4 pb-12">
          {/* Soft vertical line */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-romantic-pink/40 via-romantic-pink/15 to-transparent" />

          {/* List of Timeline Events */}
          <div className="space-y-2">
            {events.map((event, index) => (
              <TimelineItem
                key={event.id}
                event={event}
                index={index}
                onEdit={openEditModal}
                onDelete={handleDeleteEvent}
              />
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      <AddTimelineModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onEventAdded={handleAddEvent}
        onEventUpdated={handleUpdateEvent}
        event={editingEvent}
      />
    </div>
  );
}

export default Timeline;
