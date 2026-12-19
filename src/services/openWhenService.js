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

const COLLECTION_NAME = "openWhen";

export async function getOpenWhenCards() {
  if (!isFirebaseConfigured || !db) {
    const store = getLocalStore();
    return store.openWhen || [];
  }

  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("createdAt", "asc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (error) {
    console.error("Error fetching openWhen cards:", error);
    const store = getLocalStore();
    return store.openWhen || [];
  }
}

export async function addOpenWhenCard(data) {
  const newCard = {
    title: data.title || "Open when...",
    description: data.description || "",
    content: data.content || "",
    icon: data.icon || "Heart",
    authorId: data.authorId || "Syamsu",
    createdAt: isFirebaseConfigured ? serverTimestamp() : new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), newCard);
      return { id: docRef.id, ...newCard };
    } catch (error) {
      console.error("Firestore addOpenWhenCard error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  const created = { id: `ow_${Date.now()}`, ...newCard };
  store.openWhen = [...(store.openWhen || []), created];
  saveLocalStore(store);
  return created;
}

export async function updateOpenWhenCard(id, data) {
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
    } catch (error) {
      console.error("Firestore updateOpenWhenCard error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.openWhen = (store.openWhen || []).map((card) =>
    card.id === id ? { ...card, ...data } : card
  );
  saveLocalStore(store);
}

export async function deleteOpenWhenCard(id) {
  if (isFirebaseConfigured && db) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error("Firestore deleteOpenWhenCard error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.openWhen = (store.openWhen || []).filter((card) => card.id !== id);
  saveLocalStore(store);
}
