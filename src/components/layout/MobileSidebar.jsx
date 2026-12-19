import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Settings, LogOut } from "lucide-react";
import { NAV_ITEMS } from "./navItems";
import { useAuth } from "../../context/AuthContext";
import { APP_NAME, APP_TAGLINE } from "../../utils/constants";
import { ConfirmDialog } from "../ui/Modal";

export function MobileSidebar({ isOpen, onClose }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      setConfirmLogoutOpen(false);
      onClose();
      navigate("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="dialog-backdrop"
          />

          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="sidebar-shell relative w-4/5 max-w-xs h-full rounded-r-[24px] shadow-soft-lg flex flex-col z-10"
          >
            <div className="app-drawer-header p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="brand-mark w-10 h-10 rounded-2xl flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 fill-white" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-serif text-lg font-semibold text-ink tracking-wide truncate">
                    {APP_NAME}
                  </h2>
                  <p className="text-[10px] text-romantic-pinkSoft italic truncate">
                    {APP_TAGLINE}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="icon-button"
                aria-label="Tutup menu navigasi"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mx-5 divider-soft shrink-0" />

            <nav className="flex-1 min-h-0 overflow-y-auto p-4 space-y-1.5 scrollbar-none">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `nav-pill flex items-center gap-3.5 px-3.5 py-2.5 text-[13px] font-medium min-h-[48px] ${
                        isActive ? "nav-pill-active" : "nav-pill-idle"
                      }`
                    }
                  >
                    <Icon className="w-5 h-5 shrink-0" strokeWidth={1.8} />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="app-drawer-footer p-4 space-y-1.5 shrink-0">
              <div className="mx-1 mb-2 divider-soft" />

              <NavLink
                to="/settings"
                onClick={onClose}
                className={({ isActive }) =>
                  `nav-pill flex items-center gap-3.5 px-3.5 py-2.5 text-[13px] font-medium min-h-[48px] ${
                    isActive ? "nav-pill-active" : "nav-pill-idle"
                  }`
                }
              >
                <Settings className="w-5 h-5 shrink-0" strokeWidth={1.8} />
                <span className="truncate">Pengaturan</span>
              </NavLink>

              <button
                onClick={() => setConfirmLogoutOpen(true)}
                className="nav-pill nav-pill-idle w-full flex items-center gap-3.5 px-3.5 py-2.5 text-[13px] font-medium text-left min-h-[48px]"
              >
                <LogOut className="w-5 h-5 shrink-0" strokeWidth={1.8} />
                <span className="truncate">Keluar</span>
              </button>

              {user && (
                <div className="sidebar-user mt-2 flex items-center gap-3 px-2.5 py-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-white/[0.05] ring-1 ring-white/[0.07] shrink-0 flex items-center justify-center">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs font-semibold text-romantic-pinkSoft">
                        {(user.displayName || "P")[0].toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="truncate text-left min-w-0">
                    <p className="text-xs font-medium text-ink truncate">
                      {user.displayName || "Partner"}
                    </p>
                    <p className="text-[10px] text-ink-muted truncate">{user.email}</p>
                  </div>
                </div>
              )}
            </div>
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

export default MobileSidebar;
