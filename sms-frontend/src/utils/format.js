// Date and time like: 14 December 2026, 06:30 PM
export function formatDateTime(value) {
  if (!value) return "Not available";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "Not available";
  return (
    d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) +
    ", " +
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  );
}

// 1 -> ST001
export const formatStudentId = (id) => `ST${String(id).padStart(3, "0")}`;

// Reads the best error text from an axios error
export const getErrorMessage = (err, fallback) => err.response?.data?.message || fallback;
