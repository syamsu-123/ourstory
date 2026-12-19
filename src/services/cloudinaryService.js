/**
 * Cloudinary unsigned upload service
 */
export async function uploadImageToCloudinary(file, _onProgress) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  // If Cloudinary keys are not provided yet, fallback to reading file as DataURL for local preview & offline demo
  if (!cloudName || !uploadPreset) {
    console.warn("Cloudinary keys not detected in .env. Falling back to local data URL for preview.");
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          secure_url: e.target.result,
          public_id: `local_preview_${Date.now()}`,
          format: file.type.split("/")[1] || "jpeg",
        });
      };
      reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
      reader.readAsDataURL(file);
    });
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", "our_story_memories");

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error?.message || `Upload gagal dengan status ${response.status}`
      );
    }

    const data = await response.json();
    return {
      secure_url: data.secure_url,
      public_id: data.public_id,
      format: data.format,
      width: data.width,
      height: data.height,
    };
  } catch (error) {
    console.error("Cloudinary upload failed:", error);
    throw new Error(
      error.message || "Gagal mengunggah foto ke Cloudinary. Silakan periksa koneksi."
    );
  }
}

/**
 * Cloudinary unsigned audio upload (video/upload also accepts audio files)
 */
export function uploadAudioToCloudinary(file, onProgress) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    console.warn("Cloudinary keys not detected in .env. Falling back to local data URL for audio.");
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          secure_url: e.target.result,
          public_id: `local_song_${Date.now()}`,
          format: (file.type.split("/")[1] || "mp3").replace("mpeg", "mp3"),
        });
      };
      reader.onerror = () => reject(new Error("Gagal membaca file audio."));
      reader.readAsDataURL(file);
    });
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", "our_story_songs");

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && typeof onProgress === "function") {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          resolve({
            secure_url: data.secure_url,
            public_id: data.public_id,
            format: data.format,
          });
        } catch {
          reject(new Error("Respons upload tidak valid."));
        }
      } else {
        reject(new Error(`Upload gagal dengan status ${xhr.status}`));
      }
    };

    xhr.onerror = () =>
      reject(new Error("Gagal mengunggah lagu. Silakan periksa koneksi."));

    xhr.send(formData);
  });
}
