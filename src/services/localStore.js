import { STORAGE_KEYS } from "../utils/constants";
import { INITIAL_DEMO_DATA } from "./seedData";

export function getLocalStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DEMO_DATA);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.DEMO_DATA, JSON.stringify(INITIAL_DEMO_DATA));
      return { ...INITIAL_DEMO_DATA };
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error accessing localStorage:", e);
    return { ...INITIAL_DEMO_DATA };
  }
}

export function saveLocalStore(data) {
  try {
    localStorage.setItem(STORAGE_KEYS.DEMO_DATA, JSON.stringify(data));
  } catch (e) {
    console.error("Error saving to localStorage:", e);
  }
}

export function resetDemoData() {
  localStorage.setItem(STORAGE_KEYS.DEMO_DATA, JSON.stringify(INITIAL_DEMO_DATA));
  return { ...INITIAL_DEMO_DATA };
}
