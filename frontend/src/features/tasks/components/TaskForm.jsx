import { useState } from "react";

const TaskForm = ({
  task = null,
  employees = [],
  customers = [],
  fixedCustomer = null,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    assigned_to: task?.assigned_to || "",
    customer_id: fixedCustomer?.id ?? task?.customer_id ?? "",
    priority: task?.priority || "medium",
    due_date: task?.due_date?.slice(0, 10) || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const validationErrors = {};

    if (formData.title.trim().length < 2) {
      validationErrors.title = "Task title is required";
    }

    if (formData.title.trim().length > 150) {
      validationErrors.title = "Maximum 150 characters";
    }

    if (!formData.assigned_to) {
      validationErrors.assigned_to = "Select a team member";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        assigned_to: Number(formData.assigned_to),
        customer_id: formData.customer_id ? Number(formData.customer_id) : null,
        due_date: formData.due_date || null,
      });
    } catch (error) {

      setErrors({
        general:
          error.response?.data?.message ||
          "Failed to save task. Please try again.",
      });
    }
  };

  const inputClass =
    "w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-400";

  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

  const errorClass = "mt-1 text-sm text-red-600";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <fieldset disabled={loading} className="space-y-4">
        {/* Title */}
        <div>
          <label htmlFor="title" className={labelClass}>
            Task Title *
          </label>

          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
            className={inputClass}
          />

          {errors.title && <p className={errorClass}>{errors.title}</p>}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className={labelClass}>
            Description
          </label>

          <textarea
            id="description"
            name="description"
            maxLength={5000}
            rows={4}
            placeholder="Describe the task..."
            value={formData.description}
            onChange={handleChange}
            className={`${inputClass} resize-y`}
          />
        </div>

        {/* Assigned employee */}
        <div>
          <label htmlFor="assigned_to" className={labelClass}>
            Assigned To *
          </label>

          <select
            id="assigned_to"
            name="assigned_to"
            value={formData.assigned_to}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select a team member</option>

            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name}
              </option>
            ))}
          </select>

          {errors.assigned_to && (
            <p className={errorClass}>{errors.assigned_to}</p>
          )}
        </div>

        {/* Customer */}
        <div>
          <label htmlFor="customer_id" className={labelClass}>
            Related Customer (optional)
          </label>

          <select
            id="customer_id"
            name="customer_id"
            value={formData.customer_id}
            disabled={Boolean(fixedCustomer)}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">No customer</option>

            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}{customer.company ? ` - ${customer.company}` : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Priority */}
          <div>
            <label htmlFor="priority" className={labelClass}>
              Priority
            </label>

            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Due date */}
          <div>
            <label htmlFor="due_date" className={labelClass}>
              Due Date
            </label>

            <input
              id="due_date"
              name="due_date"
              type="date"
              value={formData.due_date}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {errors.general && <p className={errorClass}>{errors.general}</p>}

      </fieldset>
      {/* Form actions */}
      <div className="flex justify-end gap-3 border-t border-stone-200 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-sky-300 px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-sky-400 disabled:opacity-50"
        >
          {loading ? "Saving..." : task ? "Save Changes" : "Create Task"}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
