import { useState } from "react";
import { createSchema, employeeSchema } from "../schemas/employeesSchema";
import PasswordInput from "../../../shared/PasswordInput";

const EmployeeForm = ({
  employee = null,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const isEditing = Boolean(employee);

  const [form, setForm] = useState({
    name: employee?.name || "",
    email: employee?.email || "",
    phone: employee?.phone || "",
    password: "",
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

    setErrors({});
    setServerError("");

    const schema = isEditing ? employeeSchema : createSchema;

    const result = schema.safeParse({
      ...form,
      email: form.email.trim().toLowerCase(),
    });

    if (!result.success) {
      const fieldErrors = {};

      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0]] = issue.message;
      });

      setErrors(fieldErrors);
      return;
    }

    try {
      await onSubmit({
        ...result.data,
        phone: result.data.phone || null,
      });
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Failed to save employee",
      );
    }
  };

  const fields = [
    { name: "name", label: "Full name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "phone", label: "Phone", type: "tel" },
  ];

  if (!isEditing) {
    fields.push({
      name: "password",
      label: "Password",
      type: "password",
      Input: PasswordInput,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {serverError && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 p-3
            text-sm text-red-600"
        >
          {serverError}
        </div>
      )}

      {fields.map(({ name, label, type, Input = "input" }) => (
        <div key={name}>
          <label
            htmlFor={name}
            className="mb-1 block text-sm font-medium
              text-slate-700"
          >
            {label}
            {name !== "phone" && <span className="text-red-500"> *</span>}
          </label>

          <Input
            id={name}
            name={name}
            type={type}
            value={form[name]}
            onChange={handleChange}
            disabled={loading}
            autoComplete={name === "password" ? "new-password" : undefined}
            className={`w-full rounded-lg border px-3 py-2.5
              outline-none focus:border-sky-500
              disabled:bg-slate-100 ${
                errors[name] ? "border-red-500" : "border-slate-200"
              }`}
          />

          {errors[name] && (
            <p className="mt-1 text-xs text-red-500">{errors[name]}</p>
          )}
        </div>
      ))}

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-lg border border-slate-200
            px-4 py-2 text-slate-600 hover:bg-slate-50
            disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-sky-600 px-4 py-2
            font-medium text-white hover:bg-sky-700
            disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : isEditing
              ? "Save Changes"
              : "Create Employee"}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
