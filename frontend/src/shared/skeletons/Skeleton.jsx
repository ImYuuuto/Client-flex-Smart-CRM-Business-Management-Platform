export default function Skeleton({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-md bg-slate-200 motion-safe:animate-pulse ${className}`}
    />
  );
}
