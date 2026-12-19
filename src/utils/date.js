/**
 * Format date string or Firestore timestamp into human-readable Indonesian date
 */
export function formatDate(dateInput, options = {}) {
  if (!dateInput) return "";

  let date;
  if (dateInput.toDate && typeof dateInput.toDate === "function") {
    date = dateInput.toDate();
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    date = new Date(dateInput);
  }

  if (isNaN(date.getTime())) return "";

  const defaultOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  };

  return new Intl.DateTimeFormat("id-ID", defaultOptions).format(date);
}

/**
 * Format date with time
 */
export function formatDateTime(dateInput) {
  return formatDate(dateInput, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Calculate difference in days, hours, minutes, seconds from a startDate until now
 */
export function calculateTimeTogether(startDateInput) {
  if (!startDateInput) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 };
  }

  const start = new Date(startDateInput).getTime();
  const now = Date.now();
  let diffMs = now - start;

  if (diffMs < 0) {
    diffMs = 0;
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, totalSeconds };
}

/**
 * Relative time representation
 */
export function timeAgo(dateInput) {
  if (!dateInput) return "";
  let date = dateInput.toDate ? dateInput.toDate() : new Date(dateInput);
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);

  if (diffSec < 60) return "Baru saja";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} menit yang lalu`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} jam yang lalu`;
  if (diffSec < 2592000) return `${Math.floor(diffSec / 86400)} hari yang lalu`;
  return formatDate(date);
}
