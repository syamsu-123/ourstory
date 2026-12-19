import React from "react";
import { BrowserRouter, HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { isNativePlatform } from "./utils/native";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Memories from "./pages/Memories";
import Timeline from "./pages/Timeline";
import Letters from "./pages/Letters";
import OpenWhen from "./pages/OpenWhen";
import OurFirsts from "./pages/OurFirsts";
import PrivateNotes from "./pages/PrivateNotes";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

export function App() {
  // Di Android (Capacitor) pakai HashRouter agar reload/deep-link tetap aman;
  // di web tetap BrowserRouter supaya URL bersih.
  const Router = isNativePlatform() ? HashRouter : BrowserRouter;

  return (
    <Router>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <Routes>
              {/* Public Route */}
              <Route path="/login" element={<Login />} />

              {/* Protected App Routes */}
              <Route
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/memories" element={<Memories />} />
                <Route path="/timeline" element={<Timeline />} />
                <Route path="/letters" element={<Letters />} />
                <Route path="/open-when" element={<OpenWhen />} />
                <Route path="/our-firsts" element={<OurFirsts />} />
                <Route path="/private-notes" element={<PrivateNotes />} />
                <Route path="/settings" element={<Settings />} />
              </Route>

              {/* 404 Fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
