import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Image,
  Clock,
  Mail,
  Moon,
  Sparkles,
  Edit3,
  ArrowRight,
  Heart,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getRelationshipData } from "../services/relationshipService";
import RelationshipCounter from "../components/dashboard/RelationshipCounter";
import ParticlesBackground from "../components/ui/ParticlesBackground";
import Card from "../components/ui/Card";
import Loading from "../components/ui/Loading";

export function Dashboard() {
  const { user } = useAuth();
  const [relationship, setRelationship] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getRelationshipData();
        setRelationship(data);
      } catch (err) {
        console.error("Failed to load relationship info:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const quickCards = [
    {
      to: "/memories",
      title: "Memories",
      subtitle: "Little moments worth keeping.",
      icon: Image,
    },
    {
      to: "/timeline",
      title: "Timeline",
      subtitle: "Every chapter of our story.",
      icon: Clock,
    },
    {
      to: "/letters",
      title: "Letters",
      subtitle: "Words meant only for you.",
      icon: Mail,
    },
    {
      to: "/open-when",
      title: "Open When",
      subtitle: "For moments when words matter.",
      icon: Moon,
    },
    {
      to: "/our-firsts",
      title: "Our Firsts",
      subtitle: "The moments we'll never forget.",
      icon: Sparkles,
    },
    {
      to: "/private-notes",
      title: "Private Notes",
      subtitle: "Little things about us.",
      icon: Edit3,
    },
  ];

  const userName = user?.displayName || relationship?.personA || "Syamsu";

  if (loading) {
    return <Loading text="Membuka gerbang cerita kita..." />;
  }

  return (
    <div className="space-y-7 sm:space-y-9 min-w-0">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="hero-organic relative overflow-hidden rounded-[24px] p-7 sm:p-10 lg:p-12"
      >
        <div className="hero-glow -top-20 left-1/4 w-72 h-44 bg-romantic-pink/[0.18]" />
        <div className="hero-glow -right-12 bottom-[-7rem] w-80 h-56 bg-romantic-purple/[0.16]" />

        {/* Floating hearts — natural, subdued */}
        <motion.div
          aria-hidden
          animate={{ y: [0, -12, 0], opacity: [0.3, 0.55, 0.3], rotate: [0, 4, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="floating-heart absolute top-8 right-8 sm:right-12 text-romantic-pink"
        >
          <Heart className="w-9 h-9 sm:w-11 sm:h-11 fill-romantic-pink/25" />
        </motion.div>
        <motion.div
          aria-hidden
          animate={{ y: [0, -9, 0], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          className="floating-heart absolute bottom-10 right-24 sm:right-32 text-romantic-purple"
        >
          <Heart className="w-5 h-5 fill-romantic-purple/25" />
        </motion.div>
        <motion.div
          aria-hidden
          animate={{ y: [0, 10, 0], opacity: [0.16, 0.3, 0.16] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="floating-heart absolute top-1/2 right-[40%] text-romantic-pink"
        >
          <Heart className="w-4 h-4 fill-romantic-pink/20" />
        </motion.div>

        <ParticlesBackground count={14} speed={0.18} />

        <div className="relative z-10 max-w-2xl">
          <span className="surface-inset inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.24em] text-ink-2/90 mb-6">
            <Heart className="w-3.5 h-3.5 fill-romantic-pink text-romantic-pink" />
            A Private Space for Two
          </span>

          <p className="text-sm text-ink-muted mb-2 font-sans">Welcome back,</p>
          <h2 className="font-serif text-[2.5rem] sm:text-5xl lg:text-6xl font-semibold text-ink tracking-[-0.025em] leading-[1.04] text-glow">
            {userName}
          </h2>

          <p className="text-base sm:text-lg text-romantic-pinkSoft/90 font-serif italic mt-4 leading-relaxed">
            Welcome back to our little world.
          </p>

          <p className="text-sm text-ink-muted mt-4 max-w-lg leading-relaxed">
            A calm private space for your memories, words, milestones, and the little things that make your story feel beautiful.
          </p>
        </div>
      </motion.section>

      {/* Relationship Counter */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <RelationshipCounter
          startDate={relationship?.startDate}
          coupleNames={relationship}
        />
      </motion.div>

      {/* Quick Navigation Cards */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="section-heading sm:text-xl">
              Jelajahi Cerita Kita
            </h3>
            <p className="text-xs text-ink-muted mt-1">
              Pilih ruang kenangan yang ingin kamu buka hari ini
            </p>
          </div>
          <span className="hidden sm:flex items-center gap-1.5 text-[11px] text-romantic-pinkSoft/70">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Made with love</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {quickCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.to}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 + idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={card.to} className="block group h-full">
                  <Card hover className="p-6 relative overflow-hidden h-full flex flex-col justify-between min-h-[220px] rounded-[24px]">
                    {/* Soft corner glow */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-romantic-pink/[0.08] blur-3xl pointer-events-none group-hover:bg-romantic-pink/[0.14] transition-colors duration-[420ms]" />

                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="icon-soft w-12 h-12 rounded-2xl flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-romantic-pinkSoft group-hover:translate-x-1 transition-all duration-[420ms] ease-organic" />
                      </div>

                      <h4 className="card-title text-2xl">
                        {card.title}
                      </h4>
                      <p className="text-sm text-ink-muted mt-2 leading-relaxed max-w-[24ch]">
                        {card.subtitle}
                      </p>
                    </div>

                    <div className="pt-5 mt-6">
                      <div className="divider-soft mb-3" />
                      <div className="flex items-center justify-between text-xs text-ink-muted">
                        <span className="tracking-wide">Open space</span>
                        <span className="text-romantic-pinkSoft/80">♡</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
