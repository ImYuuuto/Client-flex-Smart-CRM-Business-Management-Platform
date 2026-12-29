import { useState } from "react";
import { validateActivityForm } from "../validation/activitiesSchema";
import { toLocalDateTime } from "../utils/activityDates";
import { ACTIVITY_TYPES } from "../constants/activityTypes";

const inputClass = "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-sky-500 disabled:bg-slate-100";

export default function ActivityForm({ activity, customers, fixedCustomer = null, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(() => ({
    title: activity?.title ?? "",
    description: activity?.description ?? "",
    type: activity?.type ?? "other",
    customer_id: fixedCustomer?.id ?? activity?.customer_id ?? "",
    activity_date: toLocalDateTime(activity?.activity_date ?? new Date()),
  }));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErrors({});
    setServerError("");
    const result = validateActivityForm(form, activity);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    try {
      await onSubmit(result.data);
    } catch (error) {
      const response = error.response?.data;
      setServerError(response?.message || "Failed to save activity");
      if (Array.isArray(response?.errors)) {
        setErrors(Object.fromEntries(response.errors.map(({ field, message }) => [field, message])));
      }
    }
  };

  const errorFor = (field) => errors[field] && <p id={`activity-${field}-error`} className="mt-1 text-xs text-red-500">{errors[field]}</p>;
  const inputProps = (field) => ({
    name: field, value: form[field], onChange: handleChange, className: inputClass,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `activity-${field}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {serverError && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{serverError}</div>}
      <fieldset disabled={loading} className="space-y-4">
        <div>
          <label htmlFor="activity-title" className="mb-1 block text-sm font-medium text-slate-700">Title *</label>
          <input id="activity-title" {...inputProps("title")} maxLength={150} placeholder="Project follow-up" />
          {errorFor("title")}
        </div>
        <div>
          <label htmlFor="activity-customer" className="mb-1 block text-sm font-medium text-slate-700">Customer *</label>
          {activity ? (
            <input id="activity-customer" value={activity.customer_name} readOnly className={`${inputClass} bg-slate-50`} />
          ) : (
            <select id="activity-customer" disabled={Boolean(fixedCustomer)} {...inputProps("customer_id")}>
              <option value="">Select a customer</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.first_name} {customer.last_name}{customer.company ? ` - ${customer.company}` : ""}
                </option>
              ))}
            </select>
          )}
          {errorFor("customer_id")}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="activity-type" className="mb-1 block text-sm font-medium text-slate-700">Type *</label>
            <select id="activity-type" {...inputProps("type")}>
              {ACTIVITY_TYPES.map((type) => <option key={type.value} value={type.value}>{type.singular}</option>)}
            </select>
            {errorFor("type")}
          </div>
          <div className="min-w-0">
            <label htmlFor="activity-date" className="mb-1 block text-sm font-medium text-slate-700">Activity date and time *</label>
            <input id="activity-date" type="datetime-local" step="1" max={toLocalDateTime()} {...inputProps("activity_date")} />
            {errorFor("activity_date")}
          </div>
        </div>
        <div>
          <label htmlFor="activity-description" className="mb-1 block text-sm font-medium text-slate-700">Description *</label>
          <textarea id="activity-description" {...inputProps("description")} rows={5} maxLength={5000}
            placeholder="What happened during the interaction?" className={`${inputClass} resize-y`} />
          <p className="text-right text-xs text-slate-400">{form.description.length}/5000</p>
          {errorFor("description")}
        </div>
      </fieldset>
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
        <button type="button" onClick={onCancel} disabled={loading}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50">Cancel</button>
        <button type="submit" disabled={loading}
          className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
          {loading ? "Saving..." : activity ? "Update Activity" : "Log Activity"}
        </button>
      </div>
    </form>
  );
}
