import { useState } from "react";
import { X, KeyRound } from "lucide-react";
import { passwordSchema } from "../schemas/employeesSchema";
import PasswordInput from "../../../shared/PasswordInput";

const ResetPasswordModal = ({
  employee,
  onClose,
  onSubmit,
  loading = false,
}) => {
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  if (!employee) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors({});
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setServerError("");

    const result = passwordSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors = {};

      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0]] = issue.message;
      });

      setErrors(fieldErrors);
      return;
    }

    try {
      await onSubmit(result.data.password);
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Failed to reset password",
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center
        justify-center bg-black/50 p-4"
      onClick={() => !loading && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reset-password-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-xl
          bg-white shadow-xl"
      >
        <div
          className="flex items-center justify-between
          border-b border-slate-200 px-6 py-4"
        >
          <h2
            id="reset-password-title"
            className="text-lg font-semibold text-slate-900"
          >
            Reset Password
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-500
              hover:bg-slate-100 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
          <div
            className="flex items-center gap-3
            rounded-lg bg-sky-50 p-3 text-sky-700"
          >
            <KeyRound size={20} />

            <p className="text-sm">
              Reset password for <strong>{employee.name}</strong>
            </p>
          </div>

          {serverError && (
            <p
              role="alert"
              className="rounded-lg bg-red-50
                p-3 text-sm text-red-600"
            >
              {serverError}
            </p>
          )}

          {[
            { name: "password", label: "New password" },
            {
              name: "confirmPassword",
              label: "Confirm password",
            },
          ].map(({ name, label }) => (
            <div key={name}>
              <label
                htmlFor={name}
                className="mb-1 block text-sm
                  font-medium text-slate-700"
              >
                {label}
              </label>

              <PasswordInput
                id={name}
                name={name}
                autoComplete="new-password"
                value={form[name]}
                onChange={handleChange}
                disabled={loading}
                className={`w-full rounded-lg border
                  px-3 py-2.5 outline-none
                  focus:border-sky-500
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
              onClick={onClose}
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
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordModal;
