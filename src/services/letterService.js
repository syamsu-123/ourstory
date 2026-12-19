import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { getLocalStore, saveLocalStore } from "./localStore";

const COLLECTION_NAME = "letters";

export async function getLetters() {
  if (!isFirebaseConfigured || !db) {
    const store = getLocalStore();
    return store.letters || [];
  }

  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (error) {
    console.error("Error fetching letters:", error);
    const store = getLocalStore();
    return store.letters || [];
  }
}

export async function getLetterById(id) {
  if (!isFirebaseConfigured || !db) {
    const store = getLocalStore();
    return (store.letters || []).find((l) => l.id === id) || null;
  }

  try {
    const snap = await getDoc(doc(db, COLLECTION_NAME, id));
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching letter by id:", error);
    return null;
  }
}

export async function addLetter(data) {
  const newLetter = {
    title: data.title || "Surat Tanpa Judul",
    content: data.content || "",
    authorId: data.authorId || "Syamsu",
    recipientId: data.recipientId || "My Love",
    date: data.date || new Date().toISOString().split("T")[0],
    isPrivate: Boolean(data.isPrivate),
    createdAt: isFirebaseConfigured ? serverTimestamp() : new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), newLetter);
      return { id: docRef.id, ...newLetter };
    } catch (error) {
      console.error("Firestore addLetter error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  const created = { id: `let_${Date.now()}`, ...newLetter };
  store.letters = [created, ...(store.letters || [])];
  saveLocalStore(store);
  return created;
}

export async function updateLetter(id, data) {
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
    } catch (error) {
      console.error("Firestore updateLetter error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.letters = (store.letters || []).map((l) =>
    l.id === id ? { ...l, ...data } : l
  );
  saveLocalStore(store);
}

export async function deleteLetter(id) {
  if (isFirebaseConfigured && db) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error("Firestore deleteLetter error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.letters = (store.letters || []).filter((l) => l.id !== id);
  saveLocalStore(store);
}
