import StatsSkeleton from "../../../shared/skeletons/StatsSkeleton";
import TableSkeleton from "../../../shared/skeletons/TableSkeleton";
import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import CustomerStats from "../components/CustomerStats";
import CustomerFilters from "../components/CustomerFilters";
import CustomerTable from "../components/CustomerTable";
import CustomerModal from "../components/CustomerModal";

import customerStore from "../stores/customerStore";
import authStore from "../../auth/store/authStore";

const Customers = () => {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const navigate = useNavigate();
  const user = authStore((state) => state.user);
  const isAdmin = user?.role === "admin";

  const {
    customers,
    employees,
    loading,
    hasLoaded,
    submitting,
    optionsLoading,
    error,
    optionsError,
    getCustomers,
    getCustomerOptions,
    createCustomer,
    updateCustomer,
    deleteCustomer,
  } = customerStore();
  const initialLoading = !hasLoaded && !error;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    status: "",
    assigned_to: "",
  });

  // Fetch customers
  useEffect(() => {
    getCustomers();
  }, [getCustomers]);

  // Fetch assignment options for admins only
  useEffect(() => {
    if (isAdmin) {
      getCustomerOptions();
    }
  }, [isAdmin, getCustomerOptions]);

  const optionsReady =
    !isAdmin || (!optionsLoading && !optionsError && employees.length > 0);

  // Statistics
  const stats = {
    total: customers.length,
    leads: customers.filter((c) => c.status === "lead").length,
    prospects: customers.filter((c) => c.status === "prospect").length,
    customers: customers.filter((c) => c.status === "customer").length,
  };

  // Filtering
  const filteredCustomers = customers.filter((customer) => {
    const search = filters.search.trim().toLowerCase();

    const searchableText = [
      `${customer.first_name} ${customer.last_name}`,
      customer.email,
      customer.phone,
      customer.company,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(search);

    const matchesStatus = !filters.status || customer.status === filters.status;

    const matchesAssignee =
      !isAdmin ||
      !filters.assigned_to ||
      (filters.assigned_to === "unassigned"
        ? customer.assigned_to == null
        : String(customer.assigned_to) === filters.assigned_to);

    return matchesSearch && matchesStatus && matchesAssignee;
  });

  // Filter handler
  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open creation modal
  const handleCreate = () => {
    if (!optionsReady) return;

    setSelectedCustomer(null);
    setIsModalOpen(true);
  };

  // Open editing modal
  const handleEdit = (customer) => {
    if (!optionsReady) return;

    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  // Close modal
  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedCustomer(null);
  };

  // View customer
  const handleView = (customer) => {
    navigate(`/customers/${customer.id}`);
  };

  // Create or update customer
  const handleSubmit = async (data) => {
    if (selectedCustomer) {
      await updateCustomer(selectedCustomer.id, data);
    } else {
      await createCustomer(data);
    }

    handleClose();
  };

  // Delete customer
  const handleDelete = async (id) => {
    if (!isAdmin) return;

    if (!window.confirm("Are you sure you want to delete this customer?")) {
      return;
    }

    try {
      await deleteCustomer(id);
    } catch {
      // The store already displays the error toast.
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customers</h1>

          <p className="text-sm text-slate-500 mt-1">
            {isAdmin
              ? "Manage and track your company customers."
              : "Manage your assigned customers."}
          </p>
        </div>

        <button
          onClick={handleCreate}
          disabled={readOnly || !optionsReady}
          className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus size={18} />
          New Customer
        </button>
      </div>

      {/* Assignment options error */}
      {isAdmin && optionsError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center justify-between gap-4">
          <p className="text-sm text-red-600">{optionsError}</p>

          <button
            onClick={getCustomerOptions}
            className="text-sm font-medium text-red-700 hover:underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      {initialLoading ? (
        <StatsSkeleton
          count={4}
          variant="inline"
          className="grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        />
      ) : (
        <CustomerStats stats={stats} />
      )}

      {/* Filters */}
      <CustomerFilters
        filters={filters}
        onChange={handleFilterChange}
        employees={isAdmin ? employees : []}
        isAdmin={isAdmin}
      />

      {/* Customer table */}
      {loading && hasLoaded && (
        <p role="status" className="sr-only">Refreshing customers...</p>
      )}
      {initialLoading ? (
        <TableSkeleton columns={6} label="Loading customers..." />
      ) : error ? (
        <div className="bg-white border border-red-200 rounded-xl p-12 text-center">
          <p className="text-sm text-red-600 mb-4">{error}</p>

          <button
            onClick={getCustomers}
            className="bg-sky-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-sky-700"
          >
            Try again
          </button>
        </div>
      ) : (
        <CustomerTable
          customers={filteredCustomers}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isAdmin={isAdmin}
          optionsReady={optionsReady}
          submitting={loading || submitting}
        />
      )}

      {/* Create/Edit modal */}
      <CustomerModal
        isOpen={isModalOpen}
        onClose={handleClose}
        customer={selectedCustomer}
        employees={isAdmin ? employees : []}
        isAdmin={isAdmin}
        onSubmit={handleSubmit}
        loading={submitting}
      />
    </div>
  );
};

export default Customers;
