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

const COLLECTION_NAME = "privateNotes";

export async function getPrivateNotes() {
  if (!isFirebaseConfigured || !db) {
    const store = getLocalStore();
    return store.privateNotes || [];
  }

  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (error) {
    console.error("Error fetching privateNotes:", error);
    const store = getLocalStore();
    return store.privateNotes || [];
  }
}

export async function addPrivateNote(data) {
  const newNote = {
    title: data.title || "Untitled Note",
    category: data.category || "random-thoughts",
    content: data.content || "",
    date: data.date || new Date().toISOString().split("T")[0],
    authorId: data.authorId || "Syamsu",
    createdAt: isFirebaseConfigured ? serverTimestamp() : new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), newNote);
      return { id: docRef.id, ...newNote };
    } catch (error) {
      console.error("Firestore addPrivateNote error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  const created = { id: `nt_${Date.now()}`, ...newNote };
  store.privateNotes = [created, ...(store.privateNotes || [])];
  saveLocalStore(store);
  return created;
}

export async function updatePrivateNote(id, data) {
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
    } catch (error) {
      console.error("Firestore updatePrivateNote error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.privateNotes = (store.privateNotes || []).map((n) =>
    n.id === id ? { ...n, ...data } : n
  );
  saveLocalStore(store);
}

export async function deletePrivateNote(id) {
  if (isFirebaseConfigured && db) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error("Firestore deletePrivateNote error:", error);
      throw error;
    }
  }

  const store = getLocalStore();
  store.privateNotes = (store.privateNotes || []).filter((n) => n.id !== id);
  saveLocalStore(store);
}
