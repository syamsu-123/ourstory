import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Mail, Lock, User, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import ParticlesBackground from "../components/ui/ParticlesBackground";
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from "../utils/constants";
import { validateEmail, validatePassword } from "../utils/validation";

export function Login() {
  const { login, register, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If already authenticated, redirect to /dashboard
  if (!authLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Silakan masukkan format email yang valid.");
      return;
    }

    if (!validatePassword(password)) {
      setError("Kata sandi harus minimal 6 karakter.");
      return;
    }

    setLoading(true);
    try {
      if (isRegistering) {
        await register(email, password, name.trim());
        showToast("Akun berhasil dibuat! Selamat datang di Our Story.", "success");
      } else {
        await login(email, password);
        showToast("Selamat datang kembali di ruang kita ♡", "success");
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Gagal masuk. Periksa kembali informasi Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell relative min-h-[100dvh] w-full bg-app overflow-hidden">
      {/* Cinematic romantic ambient backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 filter blur-sm scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-app via-app/85 to-app/95" />

      {/* Floating particles */}
      <ParticlesBackground count={32} />

      {/* Soft pink ambient glows */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-romantic-pink/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute -bottom-32 right-1/4 w-[400px] h-[400px] bg-romantic-pinkSoft/10 blur-[120px] pointer-events-none rounded-full" />

      {/* Scrollable content area — supaya kartu tidak terpotong di layar pendek / saat keyboard Android muncul */}
      <div className="relative z-10 min-h-[100dvh] w-full flex items-center justify-center px-4 py-6 sm:p-6 modal-shell overflow-y-auto overscroll-contain">
      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md rounded-[24px] surface-elevated p-6 sm:p-9 my-auto"
      >
        {/* Glowing Heart Icon */}
        <div className="flex justify-center mb-5">
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-romantic-pink to-romantic-pinkSoft flex items-center justify-center text-white shadow-glow"
          >
            <Heart className="w-7 h-7 fill-white" />
          </motion.div>
        </div>

        {/* Heading & Tagline */}
        <div className="text-center mb-6">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-white">
            {APP_NAME}
          </h1>
          <p className="text-xs sm:text-sm text-romantic-pinkSoft font-serif italic mt-1">
            {APP_TAGLINE}
          </p>
          <p className="text-xs text-ink-muted mt-3 leading-relaxed px-2">
            "{APP_DESCRIPTION}"
          </p>
        </div>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="form-error mb-4 text-center"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <Input
              label="Nama Lengkap / Panggilan"
              placeholder="Contoh: Syamsu"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={User}
              required
            />
          )}

          <Input
            label="Email"
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={Mail}
            required
            autoComplete="email"
          />

          <Input
            label="Kata Sandi"
            type="password"
            placeholder="Minimal 6 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={Lock}
            togglePassword
            required
            autoComplete="current-password"
          />

          <Button
            type="submit"
            size="lg"
            loading={loading}
            className="w-full mt-2"
          >
            {isRegistering ? "Daftar Akun Kita" : "Masuk"}
          </Button>
        </form>

        {/* Switch between Login and Register */}
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError("");
            }}
            className="text-xs text-ink-muted hover:text-romantic-pinkSoft transition-colors inline-flex items-center gap-1.5 focus:outline-none"
          >
            <Sparkles className="w-3 h-3 text-romantic-pink" />
            <span>
              {isRegistering
                ? "Sudah punya akun? Masuk di sini"
                : "Belum punya akun? Daftar"}
            </span>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-7 pt-5 text-center">
          <span className="text-[11px] text-ink-muted/70 tracking-wider">
            Private • Just for us ♡
          </span>
        </div>
      </motion.div>
      </div>
    </div>
  );
}

export default Login;
