import { useEffect, useState } from "react";
import { Plus, LayoutGrid, List } from "lucide-react";
import StatsSkeleton from "../../../shared/skeletons/StatsSkeleton";
import TableSkeleton from "../../../shared/skeletons/TableSkeleton";
import Skeleton from "../../../shared/skeletons/Skeleton";
import { PipelineSkeleton } from "../../../shared/skeletons/ContentSkeletons";

import DealStats from "../components/DealStats";
import DealFilters from "../components/DealFilters";
import DealTable from "../components/DealTable";
import DealPipeline from "../components/DealPipeline";
import DealModal from "../components/DealModal";

import dealStore from "../stores/dealStore";
import authStore from "../../auth/store/authStore";
import { CLOSED_STAGES, DEAL_STAGES } from "../constants/dealStages";

const initialFilters = {
  search: "",
  stage: "",
  assigned_to: "",
};

export default function Deals() {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const user = authStore((state) => state.user);
  const isAdmin = user?.role === "admin";

  const {
    deals,
    customers,
    employees,
    loading,
    hasLoaded,
    submitting,
    optionsLoading,
    error,
    optionsError,
    getDeals,
    getDealOptions,
    createDeal,
    updateDeal,
    updateDealStage,
    deleteDeal,
  } = dealStore();
  const initialLoading = !hasLoaded && !error;

  const [filters, setFilters] = useState(initialFilters);
  const [view, setView] = useState("pipeline");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);

  useEffect(() => {
    getDeals();
    getDealOptions();
  }, [getDeals, getDealOptions]);

  const optionsReady =
    !optionsLoading && !optionsError && (!isAdmin || employees.length > 0);

  const canCreate = optionsReady && customers.length > 0;

  // Statistics
  const openDeals = deals.filter((deal) => !CLOSED_STAGES.includes(deal.stage));

  const wonDeals = deals.filter((deal) => deal.stage === "won");
  const lostDeals = deals.filter((deal) => deal.stage === "lost");

  const closedCount = wonDeals.length + lostDeals.length;

  const sumValues = (items) =>
    items.reduce((total, deal) => total + Number(deal.value), 0);

  const stats = {
    total: deals.length,
    open: openDeals.length,
    pipelineValue: sumValues(openDeals),
    wonRevenue: sumValues(wonDeals),
    lostValue: sumValues(lostDeals),
    winRate: closedCount ? (wonDeals.length / closedCount) * 100 : 0,
  };

  // Include inactive assignees in filters
  const filterEmployees = [
    ...new Map(
      [
        ...employees,
        ...deals.map((deal) => ({
          id: deal.assigned_to,
          name: deal.assigned_name,
        })),
      ].map((employee) => [employee.id, employee]),
    ).values(),
  ];

  // Filtering
  const filteredDeals = deals.filter((deal) => {
    const search = filters.search.trim().toLowerCase();

    const matchesSearch = [
      deal.title,
      deal.description,
      deal.customer_name,
    ].some((value) => (value ?? "").toLowerCase().includes(search));

    const matchesStage = !filters.stage || deal.stage === filters.stage;

    const matchesAssignee =
      !isAdmin ||
      !filters.assigned_to ||
      String(deal.assigned_to) === filters.assigned_to;

    return matchesSearch && matchesStage && matchesAssignee;
  });

  // Modal handlers
  const handleCreate = () => {
    if (!canCreate) return;

    setSelectedDeal(null);
    setIsModalOpen(true);
  };

  const handleEdit = (deal) => {
    if (!optionsReady) return;

    setSelectedDeal(deal);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedDeal(null);
  };

  const handleSubmit = async (data) => {
    if (selectedDeal) {
      await updateDeal(selectedDeal.id, data);
    } else {
      await createDeal(data);
    }

    handleClose();
  };

  // Stage changes
  const handleStageChange = async (id, stage) => {
    try {
      await updateDealStage(id, stage);
    } catch {
      // The store already displays the error toast.
    }
  };

  // Deletion
  const handleDelete = async (deal) => {
    if (!isAdmin) return;

    if (!window.confirm(`Delete "${deal.title}"?`)) return;

    try {
      await deleteDeal(deal.id);
    } catch {
      // The store already displays the error toast.
    }
  };

  const displayProps = {
    deals: filteredDeals,
    onEdit: handleEdit,
    onDelete: handleDelete,
    onStageChange: handleStageChange,
    isAdmin,
    submitting: loading || submitting,
    optionsReady,
  };

  return (
    <div className="min-w-0 space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Deals</h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your sales opportunities and track revenue.
          </p>
        </div>

        <button
          onClick={handleCreate}
          disabled={readOnly || !canCreate || submitting || loading}
          className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
        >
          <Plus size={18} />
          New Deal
        </button>
      </div>

      {/* Options error */}
      {optionsError && (
        <div className="flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-600">
          <span>{optionsError}</span>

          <button onClick={getDealOptions} className="font-semibold underline">
            Retry
          </button>
        </div>
      )}

      {/* No available customers */}
      {optionsReady && customers.length === 0 && (
        <div className="rounded-lg bg-amber-50 p-4 text-sm text-amber-700">
          You need an available customer before creating a deal.
        </div>
      )}

      {/* Statistics */}
      {initialLoading ? (
        <StatsSkeleton
          count={6}
          variant="inline"
          className="grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        />
      ) : (
        <DealStats stats={stats} />
      )}

      {/* Filters */}
      <DealFilters
        filters={filters}
        onChange={setFilters}
        employees={filterEmployees}
        isAdmin={isAdmin}
      />

      {/* View switcher */}
      <div className="flex items-center justify-between">
        {initialLoading ? (
          <Skeleton className="h-4 w-24" />
        ) : (
          <p className="text-sm text-slate-500">{filteredDeals.length} deals found</p>
        )}

        <div className="flex rounded-lg border border-slate-200 bg-white p-1">
          {[
            { value: "pipeline", label: "Pipeline", icon: LayoutGrid },
            { value: "table", label: "Table", icon: List },
          ].map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setView(value)}
              aria-pressed={view === value}
              className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                view === value
                  ? "bg-sky-100 font-medium text-sky-700"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {loading && hasLoaded && (
        <p role="status" className="sr-only">Refreshing deals...</p>
      )}
      {initialLoading ? (
        view === "pipeline" ? (
          <PipelineSkeleton columns={DEAL_STAGES.length} />
        ) : (
          <TableSkeleton columns={7} label="Loading deals..." />
        )
      ) : error ? (
        <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
          <p>{error}</p>

          <button onClick={getDeals} className="mt-2 font-medium underline">
            Try again
          </button>
        </div>
      ) : view === "pipeline" ? (
        <DealPipeline {...displayProps} />
      ) : (
        <DealTable {...displayProps} />
      )}

      {/* Modal */}
      <DealModal
        isOpen={isModalOpen}
        onClose={handleClose}
        deal={selectedDeal}
        customers={customers}
        employees={employees}
        isAdmin={isAdmin}
        onSubmit={handleSubmit}
        loading={submitting}
      />
    </div>
  );
}
