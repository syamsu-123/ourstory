import React, { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, X, Settings, LogOut, Heart } from "lucide-react";
import { NAV_ITEMS } from "./navItems";
import { useAuth } from "../../context/AuthContext";
import { registerBackHandler } from "../../utils/native";
import { ConfirmDialog } from "../ui/Modal";

const PRIMARY_ITEMS = NAV_ITEMS.slice(0, 4);
const SECONDARY_ITEMS = NAV_ITEMS.slice(4);

const itemClass = ({ isActive }) =>
  `flex flex-col items-center justify-center gap-1 flex-1 min-w-0 py-2 rounded-[18px] transition-colors duration-350 ${
    isActive ? "text-romantic-pinkSoft" : "text-ink-muted hover:text-ink"
  }`;

const activeIconClass =
  "bg-gradient-to-br from-romantic-pink/25 to-romantic-purple/15 shadow-glow-sm ring-1 ring-romantic-pink/15";

export function BottomNav() {
  const [moreOpen, setMoreOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const secondaryActive = [...SECONDARY_ITEMS.map((item) => item.path), "/settings"].includes(
    location.pathname
  );

  useEffect(() => {
    if (!moreOpen && !confirmLogoutOpen) return undefined;
    return registerBackHandler(() => {
      if (confirmLogoutOpen) {
        setConfirmLogoutOpen(false);
      } else {
        setMoreOpen(false);
      }
      return true;
    });
  }, [moreOpen, confirmLogoutOpen]);

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      setMoreOpen(false);
      setConfirmLogoutOpen(false);
      navigate("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <nav
        className="app-bottom-nav fixed bottom-0 left-0 right-0 z-40 bg-[linear-gradient(180deg,rgba(21,29,51,0.76)_0%,rgba(11,16,32,0.97)_100%)] backdrop-blur-xl border-t border-white/[0.05]"
        aria-label="Navigasi utama"
      >
        <div className="flex items-stretch gap-0.5 px-1 pt-1.5 max-w-lg mx-auto">
          {PRIMARY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.path} to={item.path} className={itemClass}>
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex items-center justify-center w-10 h-6 rounded-full transition-all duration-350 ${
                        isActive ? activeIconClass : ""
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-medium truncate max-w-full px-1">
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 flex-1 min-w-0 py-2 rounded-2xl transition-colors duration-350 ${
              secondaryActive ? "text-romantic-pinkSoft" : "text-ink-muted hover:text-ink"
            }`}
            aria-label="Menu lainnya"
            aria-expanded={moreOpen}
          >
            <span
              className={`flex items-center justify-center w-10 h-6 rounded-full transition-all duration-350 ${
                secondaryActive ? activeIconClass : ""
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-medium truncate max-w-full px-1">Lainnya</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {moreOpen && (
          <div className="fixed inset-0 z-50 flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMoreOpen(false)}
              className="dialog-backdrop"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="relative w-full max-w-lg mx-auto surface-elevated rounded-t-[24px] shadow-soft-lg sheet-safe max-h-[85dvh] flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Menu lainnya"
            >
              <div className="flex items-center justify-between px-5 pt-4 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-romantic-pink to-romantic-purple flex items-center justify-center">
                    <Heart className="w-4 h-4 fill-white text-white" />
                  </div>
                  <h2 className="font-serif text-lg text-white">Menu Lainnya</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  className="icon-button"
                  aria-label="Tutup menu lainnya"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mx-5 divider-soft" />

              <div className="px-3 py-3 overflow-y-auto overscroll-contain min-h-0 flex-1 scrollbar-none">
                {SECONDARY_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMoreOpen(false)}
                      className={({ isActive }) =>
                        `nav-pill flex items-center gap-3.5 px-4 py-3 text-sm font-medium min-h-[48px] ${
                          isActive ? "nav-pill-active" : "nav-pill-idle"
                        }`
                      }
                    >
                      <Icon className="w-5 h-5 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}

                <NavLink
                  to="/settings"
                  onClick={() => setMoreOpen(false)}
                  className={({ isActive }) =>
                    `nav-pill flex items-center gap-3.5 px-4 py-3 text-sm font-medium min-h-[48px] ${
                      isActive ? "nav-pill-active" : "nav-pill-idle"
                    }`
                  }
                >
                  <Settings className="w-5 h-5 shrink-0" />
                  <span>Pengaturan</span>
                </NavLink>

                <button
                  type="button"
                  onClick={() => { setMoreOpen(false); setConfirmLogoutOpen(true); }}
                  className="nav-pill nav-pill-idle w-full flex items-center gap-3.5 px-4 py-3 text-sm font-medium text-rose-300/90 hover:bg-rose-500/10 min-h-[48px] text-left"
                >
                  <LogOut className="w-5 h-5 shrink-0" />
                  <span>Keluar</span>
                </button>
              </div>

              {user && (
                <div className="px-5 pb-4 pt-1">
                  <div className="sidebar-user flex items-center gap-3 px-3 py-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-romantic-pink/15 ring-1 ring-romantic-pink/20 shrink-0 flex items-center justify-center">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xs font-semibold text-romantic-pinkSoft">
                          {(user.displayName || "P")[0].toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="truncate">
                        <p className="text-xs font-medium text-ink truncate">
                        {user.displayName || "Partner"}
                      </p>
                      <p className="text-[10px] text-ink-muted truncate">{user.email}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        onConfirm={handleConfirmLogout}
        title="Keluar dari akun?"
        description="Sesi privat ini akan ditutup. Kamu perlu masuk lagi untuk membuka ruang cerita."
        confirmLabel="Ya, keluar"
        loading={loggingOut}
        danger
      />
    </>
  );
}

export default BottomNav;
