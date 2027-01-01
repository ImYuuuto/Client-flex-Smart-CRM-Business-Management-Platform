import { useState } from "react";
import { Building2 } from "lucide-react";
import { companySettingsSchema } from "../validation/companySchema";
import companyStore from "../stores/companyStore";
import authStore from "../../auth/store/authStore";

const fields = [
  { name: "name", label: "Company name", required: true },
  { name: "email", label: "Company email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "city", label: "City" },
  { name: "address", label: "Address" },
];

export default function CompanyForm({ company }) {
  const { loading, submitting, updateCompany } = companyStore();
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const [draft, setDraft] = useState(null);
  const [errors, setErrors] = useState({});
  const initial = Object.fromEntries(fields.map(({ name }) => [name, company[name] ?? ""]));
  const form = draft ?? initial;
  const dirty = fields.some(({ name }) => form[name] !== initial[name]);
  const disabled = loading || submitting || readOnly;

  const reset = () => {
    setDraft(null);
    setErrors({});
  };

  const handleChange = ({ target: { name, value } }) => {
    setDraft({ ...form, [name]: value });
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!dirty || disabled) return;
    const result = companySettingsSchema.safeParse(form);
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map((issue) => [issue.path[0], issue.message])));
      return;
    }
    setErrors({});
    try {
      if (await updateCompany(result.data)) reset();
    } catch (error) {
      const response = error.response;
      if (response?.status === 409) {
        setErrors({ email: response.data?.message || "Company email already exists" });
      } else if (response?.status === 400 && Array.isArray(response.data?.errors)) {
        setErrors(Object.fromEntries(response.data.errors.map(({ field, message }) => [field, message])));
      }
    }
  };

  return (
    <section className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <div className="shrink-0 rounded-lg bg-sky-100 p-2.5 text-sky-700">
          <Building2 size={22} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-slate-900">Company information</h2>
          <p className="mt-1 text-sm text-slate-500">Update your company's contact information.</p>
        </div>
      </div>
      {readOnly && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
          Demo accounts are read-only. Company changes are disabled.
        </p>
      )}
      <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(({ name, label, type, required }) => {
            const Input = name === "address" ? "textarea" : "input";
            return (
              <div key={name} className={name === "address" ? "sm:col-span-2" : ""}>
                <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-700">
                  {label}
                </label>
                <Input
                  id={name}
                  name={name}
                  type={type || (name === "address" ? undefined : "text")}
                  rows={name === "address" ? 3 : undefined}
                  value={form[name]}
                  onChange={handleChange}
                  required={required}
                  disabled={disabled}
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                  className={`w-full rounded-lg border px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 disabled:bg-slate-100 ${errors[name] ? "border-red-500" : "border-slate-300"}`}
                />
                {errors[name] && (
                  <p id={`${name}-error`} role="alert" className="mt-1 text-xs text-red-600">{errors[name]}</p>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={!dirty || disabled} className="flex-1 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none">
            {submitting ? "Saving..." : "Save changes"}
          </button>
          <button type="button" onClick={reset} disabled={!dirty || disabled} className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none">
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}
