import { useState } from "react";
import { validateDealForm } from "../validation/dealsSchema";

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-sky-500 disabled:bg-slate-100";

export default function DealForm({
  deal = null,
  customers = [],
  fixedCustomer = null,
  employees = [],
  isAdmin = false,
  onSubmit,
  onCancel,
  loading = false,
}) {
  const [form, setForm] = useState({
    title: deal?.title ?? "",
    description: deal?.description ?? "",
    customer_id: fixedCustomer?.id ?? deal?.customer_id ?? "",
    assigned_to: deal?.assigned_to ?? "",
    value: deal?.value ?? "",
    expected_close_date: deal?.expected_close_date?.slice(0, 10) ?? "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));

    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setErrors({});
    setServerError("");

    const result = validateDealForm(form, isAdmin);

    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    try {
      await onSubmit(result.data);
    } catch (error) {
      setServerError(error.response?.data?.message || "Failed to save deal");
    }
  };

  const customerMissing =
    deal && !customers.some((customer) => customer.id === deal.customer_id);

  const assigneeMissing =
    deal && !employees.some((employee) => employee.id === deal.assigned_to);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {serverError && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
        >
          {serverError}
        </div>
      )}

      <fieldset disabled={loading} className="space-y-4">
        {/* Title */}
        <div>
          <label
            htmlFor="deal-title"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Deal Title *
          </label>

          <input
            id="deal-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Website Development"
            className={inputClass}
          />

          {errors.title && (
            <p className="mt-1 text-xs text-red-500">{errors.title}</p>
          )}
        </div>

        {/* Customer */}
        <div>
          <label
            htmlFor="deal-customer"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Customer *
          </label>

          <select
            id="deal-customer"
            name="customer_id"
            value={form.customer_id}
            disabled={Boolean(fixedCustomer)}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select a customer</option>

            {customerMissing && (
              <option value={deal.customer_id} disabled>
                {deal.customer_name || "Restricted customer"} (Existing customer)
              </option>
            )}

            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.first_name} {customer.last_name}
                {customer.company ? ` — ${customer.company}` : ""}
              </option>
            ))}
          </select>

          {errors.customer_id && (
            <p className="mt-1 text-xs text-red-500">{errors.customer_id}</p>
          )}
        </div>

        {/* Assignee — Admin only */}
        {isAdmin && (
          <div>
            <label
              htmlFor="deal-assignee"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Assigned To *
            </label>

            <select
              id="deal-assignee"
              name="assigned_to"
              value={form.assigned_to}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select an assignee</option>

              {assigneeMissing && (
                <option value={deal.assigned_to} disabled>
                  {deal.assigned_name} (Inactive)
                </option>
              )}

              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                  {employee.role === "admin" ? " (Admin)" : ""}
                </option>
              ))}
            </select>

            {errors.assigned_to && (
              <p className="mt-1 text-xs text-red-500">{errors.assigned_to}</p>
            )}
          </div>
        )}

        {/* Value and expected closing date */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="deal-value"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Deal Value (MAD) *
            </label>

            <input
              id="deal-value"
              type="number"
              name="value"
              min="0"
              step="0.01"
              value={form.value}
              onChange={handleChange}
              placeholder="0.00"
              className={inputClass}
            />

            {errors.value && (
              <p className="mt-1 text-xs text-red-500">{errors.value}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="deal-date"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Expected Close Date
            </label>

            <input
              id="deal-date"
              type="date"
              name="expected_close_date"
              value={form.expected_close_date}
              onChange={handleChange}
              className={inputClass}
            />

            {errors.expected_close_date && (
              <p className="mt-1 text-xs text-red-500">
                {errors.expected_close_date}
              </p>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="deal-description"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Description
          </label>

          <textarea
            id="deal-description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            placeholder="Enter deal details..."
            className={`${inputClass} resize-none`}
          />

          {errors.description && (
            <p className="mt-1 text-xs text-red-500">{errors.description}</p>
          )}
        </div>
      </fieldset>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : deal ? "Update Deal" : "Create Deal"}
        </button>
      </div>
    </form>
  );
}
