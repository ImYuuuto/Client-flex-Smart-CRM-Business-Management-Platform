export const PERIOD_LABELS = {
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
  all: "All time",
};

export const currency = (value) =>
  new Intl.NumberFormat("en-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(value);

export const label = (value) =>
  value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export const bucketLabel = (value) =>
  new Date(
    value.length === 7 ? value + "-01T00:00:00Z" : value + "T00:00:00Z",
  ).toLocaleDateString("en-MA", {
    month: "short",
    ...(value.length === 7 ? { year: "2-digit" } : { day: "numeric" }),
    timeZone: "UTC",
  });

export const chartColors = [
  "#0284c7",
  "#818cf8",
  "#10b981",
  "#94a3b8",
  "#16a34a",
  "#f43f5e",
];
