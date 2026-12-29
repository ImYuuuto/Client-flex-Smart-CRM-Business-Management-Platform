const ChartPanel = ({ title, subtitle, empty, children }) => (
  <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
    <h2 className="font-semibold text-slate-900">{title}</h2>
    {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
    {empty ? (
      <div className="flex h-64 items-center justify-center text-sm text-slate-500">
        No data to display.
      </div>
    ) : (
      <div className="mt-4 h-64 min-w-0">{children}</div>
    )}
  </section>
);

export default ChartPanel;
