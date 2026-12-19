import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "./firebase";
import { STORAGE_KEYS } from "../utils/constants";

/**
 * Check if an email is permitted based on allowlist environment variable
 */
export function isEmailAllowed(email) {
  const allowedEnv = import.meta.env.VITE_ALLOWED_EMAILS;
  if (!allowedEnv) {
    // If not set, allow registration up to 2 users or allow any in local mode
    return true;
  }
  const list = allowedEnv.split(",").map((e) => e.trim().toLowerCase());
  return list.includes(email.trim().toLowerCase());
}

/**
 * Sign in user
 */
export async function loginUser(email, password) {
  if (!isFirebaseConfigured || !auth) {
    // Fallback demo authentication
    const user = {
      uid: "demo-user-syamsu",
      email: email.trim(),
      displayName: email.includes("syamsu") ? "Syamsu" : "My Love",
      photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      role: "partner",
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
    const firebaseUser = userCredential.user;

    // Fetch user profile from Firestore
    let userProfile = null;
    if (db) {
      const userRef = doc(db, "users", firebaseUser.uid);
      const userDoc = await getDoc(userRef);
      if (userDoc.exists()) {
        userProfile = userDoc.data();
      } else {
        // Create initial profile if missing
        userProfile = {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || email.split("@")[0],
          email: firebaseUser.email,
          avatar: firebaseUser.photoURL || "",
          role: "partner",
          createdAt: serverTimestamp(),
        };
        await setDoc(userRef, userProfile);
      }
    }

    const mergedUser = {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: userProfile?.name || firebaseUser.displayName || "Partner",
      photoURL: userProfile?.avatar || firebaseUser.photoURL || "",
      role: userProfile?.role || "partner",
    };

    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mergedUser));
    return mergedUser;
  } catch (error) {
    console.error("Login error:", error);
    let msg = "Terjadi kesalahan saat masuk. Silakan coba lagi.";
    if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
      msg = "Email atau kata sandi tidak sesuai.";
    } else if (error.code === "auth/too-many-requests") {
      msg = "Terlalu banyak percobaan gagal. Silakan tunggu beberapa saat.";
    } else if (error.code === "auth/network-request-failed") {
      msg = "Koneksi internet bermasalah. Periksa jaringan Anda.";
    }
    throw new Error(msg);
  }
}

/**
 * Register user (Strictly verified against allowlist)
 */
export async function registerUser(email, password, displayName) {
  if (!isEmailAllowed(email)) {
    throw new Error(
      "Akses terbatas. Email ini tidak terdaftar dalam ruang pribadi OUR STORY."
    );
  }

  if (!isFirebaseConfigured || !auth) {
    const user = {
      uid: "demo-user-" + Date.now(),
      email: email.trim(),
      displayName: displayName || "Partner",
      photoURL: "",
      role: "partner",
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const firebaseUser = userCredential.user;

    await updateProfile(firebaseUser, {
      displayName: displayName || email.split("@")[0],
    });

    if (db) {
      const userRef = doc(db, "users", firebaseUser.uid);
      await setDoc(userRef, {
        uid: firebaseUser.uid,
        name: displayName || email.split("@")[0],
        email: firebaseUser.email,
        avatar: "",
        role: "partner",
        createdAt: serverTimestamp(),
      });
    }

    const registeredUser = {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: displayName || email.split("@")[0],
      photoURL: "",
      role: "partner",
    };

    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(registeredUser));
    return registeredUser;
  } catch (error) {
    console.error("Register error:", error);
    let msg = "Gagal membuat akun.";
    if (error.code === "auth/email-already-in-use") {
      msg = "Email ini sudah terdaftar. Silakan gunakan menu Masuk.";
    } else if (error.code === "auth/weak-password") {
      msg = "Kata sandi terlalu lemah. Gunakan minimal 6 karakter.";
    }
    throw new Error(msg);
  }
}

/**
 * Logout
 */
export async function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.USER);
  if (auth && isFirebaseConfigured) {
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Signout error:", e);
    }
  }
}

/**
 * Listen for auth state changes
 */
export function subscribeToAuth(callback) {
  if (!isFirebaseConfigured || !auth) {
    const stored = localStorage.getItem(STORAGE_KEYS.USER);
    callback(stored ? JSON.parse(stored) : null);
    return () => {};
  }

  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      localStorage.removeItem(STORAGE_KEYS.USER);
      callback(null);
      return;
    }

    let profile = null;
    if (db) {
      try {
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        if (userDoc.exists()) {
          profile = userDoc.data();
        }
      } catch (err) {
        console.error("Failed to read user profile:", err);
      }
    }

    const user = {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: profile?.name || firebaseUser.displayName || "Partner",
      photoURL: profile?.avatar || firebaseUser.photoURL || "",
      role: profile?.role || "partner",
    };

    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    callback(user);
  });
}
