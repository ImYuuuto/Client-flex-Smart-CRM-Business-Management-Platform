import { useState } from "react";
import { validateNoteForm } from "../validation/notesSchema";

const inputClass = "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-sky-500 disabled:bg-slate-100";

export default function NoteForm({ note, customers, fixedCustomer = null, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    title: note?.title ?? "",
    content: note?.content ?? "",
    customer_id: fixedCustomer?.id ?? note?.customer_id ?? "",
  });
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
    const result = validateNoteForm(form, Boolean(note));
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    try {
      await onSubmit(result.data);
    } catch (error) {
      const response = error.response?.data;
      setServerError(response?.message || "Failed to save note");
      if (Array.isArray(response?.errors)) {
        setErrors(Object.fromEntries(response.errors.map(({ field, message }) => [field, message])));
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {serverError && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{serverError}</div>}
      <fieldset disabled={loading} className="space-y-4">
        <div>
          <label htmlFor="note-title" className="mb-1 block text-sm font-medium text-slate-700">Title *</label>
          <input id="note-title" name="title" value={form.title} onChange={handleChange}
            maxLength={150} placeholder="Follow-up discussion" className={inputClass} />
          {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
        </div>
        <div>
          <label htmlFor="note-customer" className="mb-1 block text-sm font-medium text-slate-700">Customer *</label>
          {note ? (
            <input id="note-customer" value={note.customer_name} readOnly className={`${inputClass} bg-slate-50`} />
          ) : (
            <select id="note-customer" disabled={Boolean(fixedCustomer)} name="customer_id" value={form.customer_id} onChange={handleChange} className={inputClass}>
              <option value="">Select a customer</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.first_name} {customer.last_name}{customer.company ? ` - ${customer.company}` : ""}
                </option>
              ))}
            </select>
          )}
          {errors.customer_id && <p className="mt-1 text-xs text-red-500">{errors.customer_id}</p>}
        </div>
        <div>
          <label htmlFor="note-content" className="mb-1 block text-sm font-medium text-slate-700">Content *</label>
          <textarea id="note-content" name="content" rows={6} maxLength={5000} value={form.content}
            onChange={handleChange} placeholder="Write your note..." className={`${inputClass} resize-y`} />
          <p className="text-right text-xs text-slate-400">{form.content.length}/5000</p>
          {errors.content && <p className="mt-1 text-xs text-red-500">{errors.content}</p>}
        </div>
      </fieldset>
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
        <button type="button" onClick={onCancel} disabled={loading}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50">Cancel</button>
        <button type="submit" disabled={loading}
          className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
          {loading ? "Saving..." : note ? "Update Note" : "Create Note"}
        </button>
      </div>
    </form>
  );
}
