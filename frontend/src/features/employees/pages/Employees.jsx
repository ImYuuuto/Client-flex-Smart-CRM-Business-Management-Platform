import StatsSkeleton from "../../../shared/skeletons/StatsSkeleton";
import TableSkeleton from "../../../shared/skeletons/TableSkeleton";
import authStore from "../../auth/store/authStore";
import { useState, useEffect } from "react";
import { Plus } from "lucide-react";

import EmployeeStats from "../components/EmployeeStats";
import EmployeeFilters from "../components/EmployeeFilters";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeModal from "../components/EmployeeModal";
import ResetPasswordModal from "../components/ResetPasswordModal";

import employeeStore from "../stores/employeeStore";

const Employees = () => {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const {
    employees,
    loading,
    hasLoaded,
    submitting,
    error,
    getEmployees,
    createEmployee,
    updateEmployee,
    updateEmployeeStatus,
    resetEmployeePassword,
  } = employeeStore();
  const initialLoading = !hasLoaded && !error;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [passwordEmployee, setPasswordEmployee] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    status: "",
  });

  useEffect(() => {
    getEmployees();
  }, [getEmployees]);

  // Statistics
  const stats = {
    total: employees.length,
    active: employees.filter((e) => e.is_active === 1).length,
    inactive: employees.filter((e) => e.is_active === 0).length,
  };

  // Filtering
  const filteredEmployees = employees.filter((employee) => {
    const search = filters.search.trim().toLowerCase();

    const matchesSearch = [employee.name, employee.email, employee.phone].some(
      (value) => (value || "").toLowerCase().includes(search),
    );

    const matchesStatus =
      !filters.status ||
      (filters.status === "active" && employee.is_active === 1) ||
      (filters.status === "inactive" && employee.is_active === 0);

    return matchesSearch && matchesStatus;
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Create and edit employee
  const handleCreate = () => {
    setSelectedEmployee(null);
    setIsModalOpen(true);
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedEmployee(null);
  };

  const handleSubmit = async (data) => {
    if (selectedEmployee) {
      await updateEmployee(selectedEmployee.id, data);
    } else {
      await createEmployee(data);
    }

    handleClose();
  };

  // Activate or deactivate employee
  const handleToggleStatus = async (employee) => {
    const isActive = employee.is_active === 1;
    const action = isActive ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${employee.name}?`,
    );

    if (!confirmed) return;

    try {
      await updateEmployeeStatus(employee.id, !isActive);
    } catch {
      // The store already displays the error toast.
    }
  };

  // Password reset
  const handleResetPassword = (employee) => {
    setPasswordEmployee(employee);
  };

  const handleClosePassword = () => {
    setPasswordEmployee(null);
  };

  const handlePasswordSubmit = async (password) => {
    await resetEmployeePassword(passwordEmployee.id, password);

    handleClosePassword();
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employees</h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your company employees and their accounts.
          </p>
        </div>

        <button
          onClick={handleCreate}
          disabled={readOnly || submitting}
          className="flex items-center gap-2 rounded-lg
            bg-sky-600 px-4 py-2.5 font-medium text-white
            hover:bg-sky-700 disabled:opacity-50"
        >
          <Plus size={20} />
          New Employee
        </button>
      </div>

      {/* Statistics */}
      {initialLoading ? (
        <StatsSkeleton
          count={3}
          variant="stack"
          className="grid-cols-1 gap-4 sm:grid-cols-3"
        />
      ) : (
        <EmployeeStats stats={stats} />
      )}

      {/* Filters */}
      <EmployeeFilters filters={filters} onChange={handleFilterChange} />

      {/* Employee table */}
      {loading && hasLoaded && (
        <p role="status" className="sr-only">Refreshing employees...</p>
      )}
      {initialLoading ? (
        <TableSkeleton columns={4} label="Loading employees..." />
      ) : error ? (
        <div
          className="rounded-xl border border-red-200
          bg-red-50 p-5 text-center"
        >
          <p className="text-sm text-red-600">{error}</p>

          <button
            onClick={getEmployees}
            className="mt-3 rounded-lg bg-red-100
              px-4 py-2 text-sm text-red-700
              hover:bg-red-200"
          >
            Try Again
          </button>
        </div>
      ) : (
        <EmployeeTable
          employees={filteredEmployees}
          onEdit={handleEdit}
          onToggleStatus={handleToggleStatus}
          onResetPassword={handleResetPassword}
          submitting={loading || submitting}
        />
      )}

      {/* Create and edit modal */}
      <EmployeeModal
        isOpen={isModalOpen}
        employee={selectedEmployee}
        onClose={handleClose}
        onSubmit={handleSubmit}
        loading={submitting}
      />

      {/* Password reset modal */}
      {passwordEmployee && (
        <ResetPasswordModal
          key={passwordEmployee.id}
          employee={passwordEmployee}
          onClose={handleClosePassword}
          onSubmit={handlePasswordSubmit}
          loading={submitting}
        />
      )}
    </div>
  );
};

export default Employees;
