import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { DEFAULT_RELATIONSHIP } from "../utils/constants";
import { getLocalStore, saveLocalStore } from "./localStore";

const DOC_PATH = ["settings", "relationship"];

export async function getRelationshipData() {
  if (!isFirebaseConfigured || !db) {
    const store = getLocalStore();
    return store.relationship || DEFAULT_RELATIONSHIP;
  }

  try {
    const ref = doc(db, ...DOC_PATH);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data();
    } else {
      // Seed initial relationship document
      const initial = {
        ...DEFAULT_RELATIONSHIP,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, initial);
      return initial;
    }
  } catch (error) {
    console.error("Error fetching relationship data:", error);
    const store = getLocalStore();
    return store.relationship || DEFAULT_RELATIONSHIP;
  }
}

export async function updateRelationshipData(data) {
  const payload = {
    ...data,
    updatedAt: isFirebaseConfigured ? serverTimestamp() : new Date().toISOString(),
  };

  // Always keep local store updated
  const store = getLocalStore();
  store.relationship = { ...store.relationship, ...payload };
  saveLocalStore(store);

  if (isFirebaseConfigured && db) {
    try {
      const ref = doc(db, ...DOC_PATH);
      await setDoc(ref, payload, { merge: true });
    } catch (error) {
      console.error("Error updating relationship data in Firestore:", error);
      throw error;
    }
  }

  return payload;
}
