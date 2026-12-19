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

const COLLECTION_NAME = "timeline";

export async function getTimelineEvents() {
  if (!isFirebaseConfigured || !db) {
    const store = getLocalStore();
    return (store.timeline || []).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("date", "asc"));
    const snapshot = await getDocs(q);
    const list = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
    return list;
  } catch (error) {
    console.error("Error fetching timeline events:", error);
    const store = getLocalStore();
    return store.timeline || [];
  }
}

export async function addTimelineEvent(data) {
  const newEvent = {
    title: data.title || "Milestone",
    description: data.description || "",
    date: data.date || new Date().toISOString().split("T")[0],
    imageUrl: data.imageUrl || "",
    createdAt: isFirebaseConfigured ? serverTimestamp() : new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), newEvent);
      return { id: docRef.id, ...newEvent };
    } catch (error) {
      console.error("Firestore addTimelineEvent error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  const created = { id: `tl_${Date.now()}`, ...newEvent };
  store.timeline = [...(store.timeline || []), created].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  saveLocalStore(store);
  return created;
}

export async function updateTimelineEvent(id, data) {
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
    } catch (error) {
      console.error("Firestore updateTimelineEvent error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.timeline = (store.timeline || []).map((item) =>
    item.id === id ? { ...item, ...data } : item
  );
  saveLocalStore(store);
}

export async function deleteTimelineEvent(id) {
  if (isFirebaseConfigured && db) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error("Firestore deleteTimelineEvent error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.timeline = (store.timeline || []).filter((item) => item.id !== id);
  saveLocalStore(store);
}
