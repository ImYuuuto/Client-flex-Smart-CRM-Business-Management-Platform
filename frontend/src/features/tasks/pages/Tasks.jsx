import StatsSkeleton from "../../../shared/skeletons/StatsSkeleton";
import TableSkeleton from "../../../shared/skeletons/TableSkeleton";
import { useState, useEffect } from "react";
import { Plus } from "lucide-react";

import TaskStats from "../components/TaskStats";
import TaskFilters from "../components/TaskFilters";
import TaskTable from "../components/TaskTable";
import TaskModal from "../components/TaskModal";

import taskStore from "../stores/taskStore";
import authStore from "../../auth/store/authStore";

const isOverdue = (task) => {
  if (task.status !== "pending" || !task.due_date) {
    return false;
  }

  return task.due_date.slice(0, 10) < new Date().toISOString().slice(0, 10);
};

const Tasks = () => {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  // Authentication
  const user = authStore((state) => state.user);
  const isAdmin = user?.role === "admin";

  // Zustand store
  const {
    tasks,
    loading,
    hasLoaded,
    submitting,
    error,
    employees,
    customers,
    optionsLoading,
    optionsError,
    getTaskOptions,
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
  } = taskStore();
  const initialLoading = !hasLoaded && !error;

  // Local UI state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    assigned_to: "",
  });

  // Fetch tasks
  useEffect(() => {
    getTasks();
  }, [getTasks]);

  // Fetch dropdown options for admins only
  useEffect(() => {
    if (isAdmin) {
      getTaskOptions();
    }
  }, [isAdmin, getTaskOptions]);

  const optionsReady = !optionsLoading && !optionsError && employees.length > 0;

  // Statistics
  const stats = {
    total: tasks.length,

    pending: tasks.filter((task) => task.status === "pending").length,

    completed: tasks.filter((task) => task.status === "completed").length,

    overdue: tasks.filter(isOverdue).length,
  };

  // Filtering
  const filteredTasks = tasks.filter((task) => {
    const search = filters.search.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      (task.description || "").toLowerCase().includes(search) ||
      (task.customer_name || "").toLowerCase().includes(search);

    const matchesStatus =
      !filters.status ||
      (filters.status === "overdue"
        ? isOverdue(task)
        : task.status === filters.status);

    const matchesPriority =
      !filters.priority || task.priority === filters.priority;

    const matchesAssignee =
      !isAdmin ||
      !filters.assigned_to ||
      String(task.assigned_to) === String(filters.assigned_to);

    return matchesSearch && matchesStatus && matchesPriority && matchesAssignee;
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
    if (!isAdmin || !optionsReady) return;

    setSelectedTask(null);
    setIsModalOpen(true);
  };

  // Open editing modal
  const handleEdit = (task) => {
    if (!isAdmin || !optionsReady) return;

    setSelectedTask({
      ...task,
      due_date: task.due_date?.slice(0, 10) || "",
    });

    setIsModalOpen(true);
  };

  // Close modal
  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  // Create or update task
  const handleSubmit = async (data) => {
    if (!isAdmin) return;

    if (selectedTask) {
      await updateTask(selectedTask.id, data);
    } else {
      await createTask(data);
    }

    handleClose();
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!isAdmin) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmed) return;

    try {
      await deleteTask(id);
    } catch {
      // The store already displays the error toast.
    }
  };

  // Complete task
  const handleComplete = async (id) => {
    try {
      await updateTaskStatus(id, "completed");
    } catch {
      // The store already displays the error toast.
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            Tasks
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {isAdmin
              ? "Manage, assign and track your company's tasks."
              : "View and manage your assigned tasks."}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={handleCreate}
            disabled={readOnly || !optionsReady}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={18} />
            {optionsLoading ? "Loading..." : "New Task"}
          </button>
        )}
      </div>

      {/* Dropdown options error */}
      {isAdmin && optionsError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          <p>{optionsError}</p>

          <button
            onClick={getTaskOptions}
            className="mt-2 font-medium underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* No available assignees */}
      {isAdmin &&
        !optionsLoading &&
        !optionsError &&
        employees.length === 0 && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
            No active users are available for task assignment.
          </div>
        )}

      {/* Statistics */}
      {initialLoading ? (
        <StatsSkeleton
          count={4}
          variant="header"
          className="grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        />
      ) : (
        <TaskStats stats={stats} />
      )}

      <TaskFilters
        filters={filters}
        onChange={handleFilterChange}
        employees={isAdmin ? employees : []}
        isAdmin={isAdmin}
      />

      {/* Tasks table */}
      {loading && hasLoaded && (
        <p role="status" className="sr-only">Refreshing tasks...</p>
      )}
      {initialLoading ? (
        <TableSkeleton columns={6} label="Loading tasks..." />
      ) : error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          <p>{error}</p>

          <button onClick={getTasks} className="mt-2 font-medium underline">
            Try again
          </button>
        </div>
      ) : (
        <TaskTable
          tasks={filteredTasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onComplete={handleComplete}
          isAdmin={isAdmin}
          optionsReady={optionsReady}
          submitting={loading || submitting}
        />
      )}

      {/* Create and edit modal */}
      {isAdmin && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleClose}
          task={selectedTask}
          employees={employees}
          customers={customers}
          onSubmit={handleSubmit}
          loading={submitting}
        />
      )}
    </div>
  );
};

export default Tasks;
