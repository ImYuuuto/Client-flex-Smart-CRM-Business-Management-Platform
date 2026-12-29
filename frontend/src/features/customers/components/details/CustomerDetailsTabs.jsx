const tabs = ["overview", "tasks", "deals", "notes", "activities"];

export default function CustomerDetailsTabs({ active, onChange, stats }) {
  return (
    <nav
      aria-label="Customer details sections"
      className="flex flex-wrap gap-1 border-b border-slate-200"
    >
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab}
          aria-pressed={active === tab}
          onClick={() => onChange(tab)}
          className={`rounded-t-lg border-b-2 px-3 py-3 text-sm font-medium capitalize sm:px-4 ${active === tab ? "border-sky-600 text-sky-700" : "border-transparent text-slate-500 hover:bg-slate-100"}`}
        >
          {tab}
          {tab !== "overview" && (
            <span className="ml-1 text-xs">({stats[tab]})</span>
          )}
        </button>
      ))}
    </nav>
  );
}
