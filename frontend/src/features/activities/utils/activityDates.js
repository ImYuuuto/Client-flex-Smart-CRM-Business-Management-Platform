const pad = (value) => String(value).padStart(2, "0");

// Use browser-local calendar fields for datetime-local inputs and day filters.
export const localDateKey = (date) =>
  `${String(date.getFullYear()).padStart(4, "0")}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const toLocalDateTime = (value = new Date()) => {
  const date = new Date(value);
  return `${localDateKey(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

export const localToUtc = (value) => {
  if (
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(value) ||
    value.slice(0, 4) < "1000"
  )
    return null;
  const normalized = value.length === 16 ? `${value}:00` : value;
  const date = new Date(normalized);
  // Reject nonexistent local times and normalized invalid calendar dates.
  if (!Number.isFinite(date.getTime()) || toLocalDateTime(date) !== normalized)
    return null;
  return date.toISOString().replace(".000Z", "Z");
};
