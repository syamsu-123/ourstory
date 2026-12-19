import React from "react";
import { Link } from "react-router-dom";
import { Compass, Home } from "lucide-react";
import Button from "../components/ui/Button";

export function NotFound() {
  return (
    <div className="app-shell min-h-[100dvh] bg-app text-white flex flex-col items-center justify-center p-6 modal-shell text-center relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-romantic-pink/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-md fade-in">
        <div className="icon-soft w-16 h-16 rounded-[22px] flex items-center justify-center mx-auto mb-6">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>

        <p className="page-eyebrow">404 �?� Page Not Found</p>

        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-2 mb-3">
          Looks like we got lost in our story.
        </h1>

        <p className="page-subtitle mb-8 not-italic">
          Halaman yang kamu tuju tidak ditemukan di dalam ruang cerita kita. Mari kembali ke beranda bersama.
        </p>

        <Link to="/dashboard">
          <Button icon={Home} size="md">
            Kembali ke Beranda �T�
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
