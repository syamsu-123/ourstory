import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Heart, Settings, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { APP_NAME } from "../../utils/constants";
import { NAV_ITEMS } from "./navItems";
import { ConfirmDialog } from "../ui/Modal";

export function Sidebar({ collapsed, setCollapsed }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      setConfirmLogoutOpen(false);
      navigate("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <aside
      className={`sidebar-shell hidden lg:flex flex-col fixed top-0 bottom-0 left-0 z-30 transition-[width] duration-[420ms] ease-organic ${
        collapsed ? "w-20" : "w-[264px]"
      }`}
    >
      <div
        className={`h-20 shrink-0 flex items-center ${
          collapsed ? "flex-col justify-center gap-1 px-2" : "justify-between px-4"
        }`}
      >
        <NavLink
          to="/dashboard"
          className={`group flex items-center gap-3 overflow-hidden rounded-2xl ${
            collapsed ? "justify-center w-full" : ""
          }`}
        >
          <div className="brand-mark w-10 h-10 rounded-2xl flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5 fill-white" />
          </div>
          {!collapsed && (
            <div className="min-w-0 flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-[0.03em] text-ink transition-colors duration-350 group-hover:text-romantic-pinkSoft truncate">
                {APP_NAME}
              </span>
              <span className="text-[10px] text-ink-muted tracking-[0.22em] uppercase truncate">
                Private Space
              </span>
            </div>
          )}
        </NavLink>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`icon-button text-ink-muted hover:text-ink ${
            collapsed ? "!w-[2rem] !h-[2rem] !min-w-[2rem] !min-h-[2rem]" : ""
          }`}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <div className="mx-4 divider-soft shrink-0" />

      <nav className="flex-1 min-h-0 py-5 px-3 space-y-1.5 overflow-y-auto scrollbar-none">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-pill flex items-center gap-3.5 px-3.5 py-2.5 text-[13px] font-medium tracking-[0.01em] ${
                  isActive ? "nav-pill-active" : "nav-pill-idle"
                } ${collapsed ? "justify-center px-0" : ""}`
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 space-y-1.5 shrink-0">
        <div className="mx-1 mb-2 divider-soft" />

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `nav-pill flex items-center gap-3.5 px-3.5 py-2.5 text-[13px] font-medium tracking-[0.01em] ${
              isActive ? "nav-pill-active" : "nav-pill-idle"
            } ${collapsed ? "justify-center px-0" : ""}`
          }
          title={collapsed ? "Pengaturan" : undefined}
        >
          <Settings className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
          {!collapsed && <span className="truncate">Pengaturan</span>}
        </NavLink>

        <button
          onClick={() => setConfirmLogoutOpen(true)}
          className={`nav-pill nav-pill-idle w-full flex items-center gap-3.5 px-3.5 py-2.5 text-[13px] font-medium tracking-[0.01em] ${
            collapsed ? "justify-center px-0" : ""
          }`}
          title={collapsed ? "Keluar" : undefined}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" strokeWidth={1.8} />
          {!collapsed && <span className="truncate">Keluar</span>}
        </button>

        {!collapsed && user && (
          <div className="sidebar-user mt-2 flex items-center gap-3 px-2.5 py-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-white/[0.05] ring-1 ring-white/[0.07] shrink-0 flex items-center justify-center">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || "Avatar"} className="w-full h-full object-cover" />
              ) : (
                <span className="text-sm font-semibold text-romantic-pinkSoft">
                  {(user.displayName || "P")[0].toUpperCase()}
                </span>
              )}
            </div>
            <div className="truncate text-left min-w-0">
              <p className="text-[13px] font-medium text-ink truncate">{user.displayName || "Partner"}</p>
              <p className="text-[11px] text-ink-muted truncate">{user.email || "Private member"}</p>
            </div>
          </div>
        )}
      </div>
      </aside>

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

export default Sidebar;
