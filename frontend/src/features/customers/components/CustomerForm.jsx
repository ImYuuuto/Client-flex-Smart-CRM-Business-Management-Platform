import { useState } from "react";
import { validateCustomerForm } from "../validation/customerSchema";

const CustomerForm = ({
  customer = null,
  employees = [],
  isAdmin = false,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [form, setForm] = useState({
    first_name: customer?.first_name ?? "",
    last_name: customer?.last_name ?? "",
    email: customer?.email ?? "",
    phone: customer?.phone ?? "",
    company: customer?.company ?? "",
    city: customer?.city ?? "",
    address: customer?.address ?? "",
    status: customer?.status ?? "lead",
    assigned_to: customer?.assigned_to ?? "",
  });

  const [errors, setErrors] = useState({});

  const inputClass =
    "w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-500";

  const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";
  const errorClass = "mt-1 text-sm text-red-600";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({ ...prev, [name]: undefined, general: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const result = validateCustomerForm(form, isAdmin);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    try {
      await onSubmit(result.data);
    } catch (err) {
      setErrors({
        general: err.response?.data?.message || err.message || "Something went wrong.",
      });
    }
  };

  const fields = [
    {
      name: "first_name",
      label: "First name",
      required: true,
      maxLength: 100,
    },
    {
      name: "last_name",
      label: "Last name",
      required: true,
      maxLength: 100,
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      maxLength: 150,
    },
    {
      name: "phone",
      label: "Phone",
      type: "tel",
      maxLength: 30,
    },
    {
      name: "company",
      label: "Company",
      maxLength: 150,
    },
    {
      name: "city",
      label: "City",
      maxLength: 100,
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {errors.general && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm">
          {errors.general}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className={labelClass}>
              {field.label}
              {field.required && <span className="text-red-500"> *</span>}
            </label>

            <input
              id={field.name}
              type={field.type || "text"}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              required={field.required}
              maxLength={field.maxLength}
              disabled={loading}
              className={inputClass}
            />
            {errors[field.name] && <p className={errorClass}>{errors[field.name]}</p>}
          </div>
        ))}
      </div>

      {/* Address */}
      <div>
        <label htmlFor="address" className={labelClass}>
          Address
        </label>

        <textarea
          id="address"
          name="address"
          value={form.address}
          onChange={handleChange}
          rows={3}
          maxLength={1000}
          disabled={loading}
          className={`${inputClass} resize-none`}
        />
        {errors.address && <p className={errorClass}>{errors.address}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Status */}
        <div>
          <label htmlFor="status" className={labelClass}>
            Status
          </label>

          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            disabled={loading}
            className={inputClass}
          >
            <option value="lead">Lead</option>
            <option value="prospect">Prospect</option>
            <option value="customer">Customer</option>
            <option value="inactive">Inactive</option>
          </select>
          {errors.status && <p className={errorClass}>{errors.status}</p>}
        </div>

        {/* Assignment — Admin only */}
        {isAdmin && (
          <div>
            <label htmlFor="assigned_to" className={labelClass}>
              Assigned to
            </label>

            <select
              id="assigned_to"
              name="assigned_to"
              value={form.assigned_to}
              onChange={handleChange}
              disabled={loading}
              className={inputClass}
            >
              <option value="">Unassigned</option>

              {customer?.assigned_to != null &&
                !employees.some(
                  (employee) =>
                    Number(employee.id) === Number(customer.assigned_to),
                ) && (
                  <option value={customer.assigned_to} disabled>
                    {customer.assigned_name || "Unavailable user"}
                  </option>
                )}

              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </select>
            {errors.assigned_to && <p className={errorClass}>{errors.assigned_to}</p>}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2.5 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : customer
              ? "Save Changes"
              : "Create Customer"}
        </button>
      </div>
    </form>
  );
};

export default CustomerForm;
