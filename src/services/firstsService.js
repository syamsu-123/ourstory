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

const COLLECTION_NAME = "ourFirsts";

export async function getFirstsMilestones() {
  if (!isFirebaseConfigured || !db) {
    const store = getLocalStore();
    return (store.ourFirsts || []).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("date", "asc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (error) {
    console.error("Error fetching ourFirsts milestones:", error);
    const store = getLocalStore();
    return store.ourFirsts || [];
  }
}

export async function addFirstsMilestone(data) {
  const newMilestone = {
    title: data.title || "First...",
    icon: data.icon || "Heart",
    date: data.date || new Date().toISOString().split("T")[0],
    description: data.description || "",
    photoUrl: data.photoUrl || "",
    createdAt: isFirebaseConfigured ? serverTimestamp() : new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), newMilestone);
      return { id: docRef.id, ...newMilestone };
    } catch (error) {
      console.error("Firestore addFirstsMilestone error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  const created = { id: `fst_${Date.now()}`, ...newMilestone };
  store.ourFirsts = [...(store.ourFirsts || []), created];
  saveLocalStore(store);
  return created;
}

export async function updateFirstsMilestone(id, data) {
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
    } catch (error) {
      console.error("Firestore updateFirstsMilestone error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.ourFirsts = (store.ourFirsts || []).map((m) =>
    m.id === id ? { ...m, ...data } : m
  );
  saveLocalStore(store);
}

export async function deleteFirstsMilestone(id) {
  if (isFirebaseConfigured && db) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error("Firestore deleteFirstsMilestone error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.ourFirsts = (store.ourFirsts || []).filter((m) => m.id !== id);
  saveLocalStore(store);
}
