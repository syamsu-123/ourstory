import {
  collection,
  getDocs,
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

const COLLECTION_NAME = "memories";

export async function getMemories() {
  if (!isFirebaseConfigured || !db) {
    const store = getLocalStore();
    return store.memories || [];
  }

  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("date", "desc"));
    const snapshot = await getDocs(q);
    const list = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
    return list;
  } catch (error) {
    console.error("Error fetching memories:", error);
    const store = getLocalStore();
    return store.memories || [];
  }
}

export async function addMemory(data) {
  const newMemory = {
    title: data.title || "Untitled Memory",
    caption: data.caption || "",
    date: data.date || new Date().toISOString().split("T")[0],
    location: data.location || "",
    imageUrl: data.imageUrl || "",
    publicId: data.publicId || "",
    isFavorite: Boolean(data.isFavorite),
    createdBy: data.createdBy || "Partner",
    createdAt: isFirebaseConfigured ? serverTimestamp() : new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), newMemory);
      return { id: docRef.id, ...newMemory };
    } catch (error) {
      console.error("Firestore addMemory error:", error);
      throw error;
    }
  }

  // Fallback to local store
  const store = getLocalStore();
  const created = { id: `mem_${Date.now()}`, ...newMemory };
  store.memories = [created, ...(store.memories || [])];
  saveLocalStore(store);
  return created;
}

export async function updateMemory(id, data) {
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
    } catch (error) {
      console.error("Firestore updateMemory error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.memories = (store.memories || []).map((m) =>
    m.id === id ? { ...m, ...data } : m
  );
  saveLocalStore(store);
}

export async function toggleFavorite(id, currentStatus) {
  return updateMemory(id, { isFavorite: !currentStatus });
}

export async function deleteMemory(id) {
  if (isFirebaseConfigured && db) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error("Firestore deleteMemory error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.memories = (store.memories || []).filter((m) => m.id !== id);
  saveLocalStore(store);
}
