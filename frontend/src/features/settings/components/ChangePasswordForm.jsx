import { useState } from "react";
import { KeyRound } from "lucide-react";
import PasswordInput from "../../../shared/PasswordInput";
import authStore from "../../auth/store/authStore";
import { changePasswordSchema } from "../validation/changePasswordSchema";

const fields = [
  {
    name: "currentPassword",
    label: "Current password",
    autoComplete: "current-password",
  },
  { name: "newPassword", label: "New password", autoComplete: "new-password" },
  {
    name: "confirmPassword",
    label: "Confirm new password",
    autoComplete: "new-password",
  },
];

export default function ChangePasswordForm() {
  const changePassword = authStore((state) => state.changePassword);
  const loading = authStore((state) => state.loading);
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = ({ target: { name, value } }) => {
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading || readOnly) return;
    const result = changePasswordSchema.safeParse(form);
    if (!result.success) {
      setErrors(
        Object.fromEntries(
          result.error.issues.map((issue) => [issue.path[0], issue.message]),
        ),
      );
      return;
    }
    setErrors({});
    try {
      const { currentPassword, newPassword } = result.data;
      await changePassword({ currentPassword, newPassword });
      // ProtectedRoute redirects to login when the store clears the session.
    } catch (error) {
      const response = error.response;
      if (response?.status === 400) {
        if (response.data?.message === "Current password is incorrect") {
          setErrors({ currentPassword: response.data.message });
        } else if (Array.isArray(response.data?.errors)) {
          setErrors(
            Object.fromEntries(
              response.data.errors.map(({ field, message }) => [
                field,
                message,
              ]),
            ),
          );
        }
      }
      // The auth store handles API error notifications.
    }
  };

  return (
    <section className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <div className="shrink-0 rounded-lg bg-sky-100 p-2.5 text-sky-700">
          <KeyRound size={22} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-slate-900">
            Change password
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Changing your password signs you out of all sessions.
          </p>
        </div>
      </div>
      {readOnly && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
          Demo accounts are read-only. Password changes are disabled.
        </p>
      )}
      <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
        {fields.map(({ name, label, autoComplete }) => (
          <div key={name}>
            <label
              htmlFor={name}
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              {label}
            </label>
            <PasswordInput
              id={name}
              name={name}
              autoComplete={autoComplete}
              value={form[name]}
              onChange={handleChange}
              disabled={loading || readOnly}
              required
              aria-invalid={Boolean(errors[name])}
              aria-describedby={
                errors[name]
                  ? `${name}-error`
                  : name === "newPassword"
                    ? "password-requirements"
                    : undefined
              }
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 disabled:bg-slate-100 ${errors[name] ? "border-red-500" : "border-slate-300"}`}
            />
            {errors[name] && (
              <p
                id={`${name}-error`}
                role="alert"
                className="mt-1 text-xs text-red-600"
              >
                {errors[name]}
              </p>
            )}
            {name === "newPassword" && (
              <p
                id="password-requirements"
                className="mt-1 text-xs text-slate-500"
              >
                At least 8 characters, up to 72 bytes.
              </p>
            )}
          </div>
        ))}
        <button
          type="submit"
          disabled={loading || readOnly}
          className="w-full rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {loading ? "Changing password..." : "Change password"}
        </button>
      </form>
    </section>
  );
}
