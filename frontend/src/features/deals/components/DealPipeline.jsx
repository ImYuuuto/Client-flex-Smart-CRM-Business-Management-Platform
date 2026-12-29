import DealCard from "./DealCard";
import { DEAL_STAGES } from "../constants/dealStages";

export default function DealPipeline({
  deals = [],
  onEdit,
  onDelete,
  onStageChange,
  isAdmin = false,
  submitting = false,
  optionsReady = true,
}) {
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex min-w-max items-start gap-4">
        {DEAL_STAGES.map((stage) => {
          const stageDeals = deals.filter((deal) => deal.stage === stage.value);

          const totalValue = stageDeals.reduce(
            (total, deal) => total + Number(deal.value),
            0,
          );

          return (
            <div
              key={stage.value}
              className="w-72 shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-3"
            >
              {/* Column header */}
              <div className="mb-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${stage.color}`}
                  >
                    {stage.label}
                  </span>

                  <span className="rounded-full bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600">
                    {stageDeals.length}
                  </span>
                </div>

                <p className="mt-3 text-sm font-semibold text-slate-600">
                  {totalValue.toLocaleString("en-MA")} MAD
                </p>
              </div>

              {/* Column deals */}
              <div className="space-y-3">
                {stageDeals.map((deal) => (
                  <DealCard
                    key={deal.id}
                    deal={deal}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStageChange={onStageChange}
                    isAdmin={isAdmin}
                    submitting={submitting}
                    optionsReady={optionsReady}
                  />
                ))}

                {stageDeals.length === 0 && (
                  <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-400">
                    No deals
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
