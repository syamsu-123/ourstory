import { ALLOWED_IMAGE_TYPES, MAX_FILE_SIZE_MB } from "./constants";

export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: "File gambar tidak ditemukan." };
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: "Format file tidak didukung. Harap upload format JPG, PNG, atau WebP.",
    };
  }

  const maxSizeBytes = MAX_FILE_SIZE_MB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `Ukuran file terlalu besar. Maksimum ukuran adalah ${MAX_FILE_SIZE_MB}MB.`,
    };
  }

  return { valid: true, error: null };
}

export function validateEmail(email) {
  if (!email || typeof email !== "string") return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

export function validatePassword(password) {
  if (!password || typeof password !== "string") return false;
  return password.length >= 6;
}
