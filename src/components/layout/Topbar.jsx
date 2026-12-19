import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Menu, Bell, User, Settings, LogOut, Moon, Sun } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { useToast } from "../../context/ToastContext";
import MusicPlayer from "./MusicPlayer";
import { ConfirmDialog } from "../ui/Modal";

const PAGE_TITLES = {
  "/": "Beranda",
  "/dashboard": "Beranda",
  "/memories": "Memories Gallery",
  "/timeline": "Our Timeline",
  "/letters": "Surat Digital",
  "/open-when": "Open When Letters",
  "/our-firsts": "Our Firsts Milestones",
  "/private-notes": "Private Notes",
  "/settings": "Pengaturan",
};

export function Topbar({ onOpenMobileMenu, showMenuButton = true }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const dropdownRef = useRef(null);

  const currentTitle = PAGE_TITLES[location.pathname] || "Our Story";

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNotificationClick = () => {
    showToast("Setiap detik bersamamu adalah momen paling berharga.", "info");
  };

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      setDropdownOpen(false);
      setConfirmLogoutOpen(false);
      navigate("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <header className="app-topbar px-4 sm:px-8 bg-app/60 backdrop-blur-xl sticky top-0 z-20 flex items-center justify-between gap-3 min-h-[4.5rem] border-b border-white/[0.04]">
      <div className="relative flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
        {showMenuButton && (
          <button
            onClick={onOpenMobileMenu}
            className="icon-button lg:hidden"
            aria-label="Buka menu navigasi"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="min-w-0">
          <p className="page-eyebrow text-[10px] text-romantic-pinkSoft/80">Our Story</p>
          <h1 className="font-serif text-lg sm:text-2xl font-semibold text-ink tracking-[0.01em] truncate">
            {currentTitle}
          </h1>
        </div>

        <div className="shrink-0 hidden md:block">
          <MusicPlayer />
        </div>
      </div>

      <div className="relative flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button
          onClick={toggleTheme}
          className="topbar-control"
          aria-label={theme === "dark" ? "Ganti ke Soft Midnight" : "Ganti ke Dark Romantic"}
          title={theme === "dark" ? "Soft Midnight" : "Dark Romantic"}
        >
          {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        <button
          onClick={handleNotificationClick}
          className="topbar-control relative"
          aria-label="Pesan cinta kecil"
          title="Klik untuk bisikan cinta"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-romantic-pink animate-pulse" />
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-white/[0.045] hover:bg-white/[0.08] ring-1 ring-white/[0.05] transition-all duration-350"
            aria-expanded={dropdownOpen}
            aria-label="User profile menu"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-romantic-pink to-romantic-purple flex items-center justify-center text-white overflow-hidden text-xs font-semibold shadow-glow-sm">
              {user?.photoURL ? <img src={user.photoURL} alt={user.displayName || "Avatar"} className="w-full h-full object-cover" /> : <span>{(user?.displayName || "S")[0].toUpperCase()}</span>}
            </div>
            <span className="hidden sm:inline text-sm font-medium text-ink-2 max-w-[120px] truncate">{user?.displayName || "Partner"}</span>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-3 w-56 rounded-[24px] surface-elevated py-2 z-50 text-sm overflow-hidden fade-in">
              <div className="px-4 py-2.5 min-w-0">
                <p className="font-medium text-ink truncate">{user?.displayName || "Partner"}</p>
                <p className="text-[11px] text-ink-muted truncate mt-0.5">{user?.email || "Private member"}</p>
              </div>
              <div className="mx-3 divider-soft" />
              <Link to="/settings" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-ink-2 hover:text-ink hover:bg-white/[0.05] transition-colors duration-300 min-w-0"><User className="w-4 h-4 text-romantic-pinkSoft shrink-0" /><span className="truncate">Profil & Akun</span></Link>
              <Link to="/settings" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-ink-2 hover:text-ink hover:bg-white/[0.05] transition-colors duration-300 min-w-0"><Settings className="w-4 h-4 text-romantic-pinkSoft shrink-0" /><span className="truncate">Pengaturan</span></Link>
              <div className="mx-3 my-1 divider-soft" />
              <button onClick={() => { setDropdownOpen(false); setConfirmLogoutOpen(true); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-ink-muted hover:text-ink hover:bg-white/[0.05] text-left transition-colors duration-300 min-w-0"><LogOut className="w-4 h-4 shrink-0" /><span className="truncate">Keluar</span></button>
            </div>
          )}
        </div>
      </div>
      </header>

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

export default Topbar;
