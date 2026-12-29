import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import authStore from "../../auth/store/authStore";
import customerStore from "../stores/customerStore";
import customerDetailsStore from "../stores/customerDetailsStore";
import CustomerHeader from "../components/details/CustomerHeader";
import CustomerDetailsStats from "../components/details/CustomerDetailsStats";
import CustomerDetailsTabs from "../components/details/CustomerDetailsTabs";
import CustomerOverview from "../components/details/CustomerOverview";
import CustomerTasks from "../components/details/CustomerTasks";
import CustomerDeals from "../components/details/CustomerDeals";
import CustomerNotes from "../components/details/CustomerNotes";
import CustomerActivities from "../components/details/CustomerActivities";

function CustomerDetailsContent({ customerId }) {
  const user = authStore((state) => state.user);
  const isAdmin = user?.role === "admin";
  const { employees, optionsLoading, optionsError, getCustomerOptions } =
    customerStore();
  const {
    customerId: loadedId,
    data,
    loading,
    submitting,
    error,
    errorStatus,
    mutationError,
    openCustomer,
    refreshDetails,
    leaveCustomer,
  } = customerDetailsStore();
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    openCustomer(customerId);
    if (isAdmin) getCustomerOptions();
    return () => leaveCustomer(customerId);
  }, [customerId, isAdmin, openCustomer, leaveCustomer, getCustomerOptions]);

  if (loadedId !== customerId || (!data && loading)) {
    return (
      <p className="py-16 text-center text-sm text-slate-500">
        Loading customer details...
      </p>
    );
  }

  if (!data) {
    const unavailable = [403, 404].includes(errorStatus);
    return (
      <div className="space-y-4">
        <Link
          to="/customers"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-sky-700"
        >
          <ArrowLeft size={17} /> Back to Customers
        </Link>
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-white p-8 text-center"
        >
          <h1 className="font-semibold text-slate-900">
            {unavailable ? "Customer unavailable" : "Could not load customer"}
          </h1>
          <p className="mt-2 text-sm text-red-600">
            {error || "Customer not found"}
          </p>
          {!unavailable && errorStatus !== 400 && (
            <button
              type="button"
              onClick={refreshDetails}
              className="mt-4 text-sm font-medium text-sky-700 underline"
            >
              Try again
            </button>
          )}
        </div>
      </div>
    );
  }

  const { customer, stats, tasks, deals, notes, activities } = data;
  const busy = loading || submitting;
  const optionsReady = !isAdmin || (!optionsLoading && !optionsError);
  const tabProps = { customer, busy, isAdmin };
  const assignmentProps = { employees, optionsReady };

  return (
    <div className="min-w-0 space-y-6">
      <CustomerHeader {...tabProps} {...assignmentProps} />
      <CustomerDetailsStats stats={stats} />
      {isAdmin && optionsError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-600"
        >
          <span>{optionsError}</span>
          <button
            type="button"
            onClick={getCustomerOptions}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}
      {mutationError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-4 text-sm text-red-600"
        >
          {mutationError}
        </p>
      )}
      <CustomerDetailsTabs active={tab} onChange={setTab} stats={stats} />
      {tab === "overview" && (
        <CustomerOverview
          customer={customer}
          activities={activities}
          onViewActivities={() => setTab("activities")}
        />
      )}
      {tab === "tasks" && (
        <CustomerTasks {...tabProps} {...assignmentProps} tasks={tasks} />
      )}
      {tab === "deals" && (
        <CustomerDeals {...tabProps} {...assignmentProps} deals={deals} />
      )}
      {tab === "notes" && (
        <CustomerNotes {...tabProps} userId={user?.id} notes={notes} />
      )}
      {tab === "activities" && (
        <CustomerActivities
          {...tabProps}
          userId={user?.id}
          activities={activities}
        />
      )}
    </div>
  );
}

export default function CustomerDetails() {
  const { id } = useParams();
  return <CustomerDetailsContent key={id} customerId={id} />;
}
