import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import MobileSidebar from "./MobileSidebar";
import BottomNav from "./BottomNav";
import Topbar from "./Topbar";
import ToastContainer from "../ui/Toast";
import { isNativePlatform } from "../../utils/native";

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isNative = isNativePlatform();

  return (
    <div className="app-shell app-canvas min-h-[100dvh] bg-app text-ink relative flex flex-col antialiased">
      <div className="fixed inset-0 pointer-events-none bg-ambient-glow -z-10" />

      <div className="fixed -top-28 left-1/4 w-[28rem] h-[28rem] bg-romantic-pink/[0.08] ambient-orb -z-10 animate-drift" />
      <div className="fixed bottom-[-8rem] right-1/4 w-[24rem] h-[24rem] bg-romantic-purple/[0.075] ambient-orb -z-10 animate-drift" />

      {/* Desktop Sidebar (disembunyikan di versi Android) */}
      {!isNative && (
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      )}

      {/* Mobile Drawer (disembunyikan di versi Android) */}
      {!isNative && (
        <MobileSidebar
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-[420ms] ease-organic ${
          isNative ? "" : collapsed ? "lg:pl-20" : "lg:pl-[264px]"
        }`}
      >
        <Topbar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          showMenuButton={!isNative}
        />

        <main
          className={`flex-1 min-w-0 w-full max-w-[1440px] mx-auto px-4 py-5 sm:px-6 sm:py-6 md:px-8 md:py-7 lg:px-10 lg:py-9 overflow-x-hidden ${
            isNative ? "main-safe-nav" : "pb-12 sm:pb-14"
          }`}
        >
          <Outlet />
        </main>
      </div>

      {/* Bottom Navigation (hanya versi Android) */}
      {isNative && <BottomNav />}

      {/* Global Toast Container */}
      <ToastContainer />
    </div>
  );
}

export default AppLayout;
