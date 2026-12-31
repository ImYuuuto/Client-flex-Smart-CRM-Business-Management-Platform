import { Link, useNavigate } from "react-router-dom";
import { loginSchema } from "../schemas/authSchema";
import useAuthStore from "../store/authStore";
import { useState } from "react";
import PasswordInput from "../../../shared/PasswordInput";
const LoginForm = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    const validation = loginSchema.safeParse(formData);

    if (!validation.success) {
      const formattedErrors = {};

      validation.error.issues.forEach((issue) => {
        formattedErrors[issue.path[0]] = issue.message;
      });

      setErrors(formattedErrors);
      return;
    }

    setErrors({});

    try {
      const result = await login(validation.data);
      if (result) navigate("/dashboard", { replace: true });
    } catch (error) {
      setErrors({
        general: error.response?.data?.message || "Login failed",
      });
    }
  };

  return (
    <div className="w-full max-w-md rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-slate-900">Welcome back</h2>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="name@company.com"
            className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-stone-400 outline-none focus:border-sky-400"
            onChange={handleChange}
            name="email"
          />
          {errors.email && (
            <p className="text-sm font-medium text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="•••••••••••"
            className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-stone-400 outline-none focus:border-sky-400"
            onChange={handleChange}
            name="password"
          />
          {errors.password && (
            <p className="text-sm font-medium text-red-600">
              {errors.password}
            </p>
          )}
        </div>
        {errors.general && (
          <p className="text-sm font-medium text-red-600">{errors.general}</p>
        )}
        <button
          disabled={loading}
          type="submit"
          className="w-full rounded-lg bg-sky-300 py-2.5 text-sm font-semibold text-slate-900 hover:bg-sky-400"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-700">
        Want to add your company?{" "}
        <Link
          to={"/join-us"}
          className="font-medium text-sky-700 underline hover:text-sky-800"
        >
          Join Us
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
