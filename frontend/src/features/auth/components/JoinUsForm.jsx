import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authStore from "../store/authStore";
import { registerSchema } from "../schemas/authSchema";
import PasswordInput from "../../../shared/PasswordInput";

const JoinUsForm = () => {
  const navigate = useNavigate();

  const register = authStore((state) => state.register);
  const loading = authStore((state) => state.loading);

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    acknowledgedEducationalUse: false,
    company: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
    },
    admin: {
      name: "",
      email: "",
      password: "",
      phone: "",
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const [section, field] = name.split(".");

    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
      general: undefined,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErrors({});

    const result = registerSchema.safeParse(formData);

    if (!result.success) {
      const validationErrors = {};

      result.error.issues.forEach((issue) => {
        validationErrors[issue.path.join(".")] = issue.message;
      });

      setErrors(validationErrors);
      return;
    }

    try {
      const response = await register(result.data);
      if (response) navigate("/login", { replace: true });
    } catch (error) {
      const message = error.response?.data?.message;

      setErrors({
        general:
          message === "EMAIL_ALREADY_EXISTS"
            ? "An account with this email already exists."
            : message || "Registration failed. Please try again.",
      });
    }
  };

  const inputClass =
    "w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-stone-400 outline-none focus:border-sky-400";

  const labelClass =
    "mb-1.5 block text-sm font-medium text-slate-700";

  const errorClass = "mt-1 text-sm font-medium text-red-600";

  return (
    <div className="w-full max-w-2xl rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-slate-900">
        Join Us
      </h2>

      <form className="space-y-6" onSubmit={handleSubmit} noValidate>
        {/* Company information */}
        <section className="space-y-4">
          <h3 className="border-b border-stone-200 pb-2 font-semibold text-slate-900">
            Company Information
          </h3>

          <div>
            <label htmlFor="companyName" className={labelClass}>
              Company Name
            </label>
            <input
              id="companyName"
              type="text"
              name="company.name"
              placeholder="Acme Inc."
              value={formData.company.name}
              onChange={handleChange}
              className={inputClass}
            />
            {errors["company.name"] && (
              <p className={errorClass}>
                {errors["company.name"]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="companyEmail" className={labelClass}>
              Company Email
            </label>
            <input
              id="companyEmail"
              type="email"
              name="company.email"
              placeholder="contact@company.com"
              value={formData.company.email}
              onChange={handleChange}
              className={inputClass}
            />
            {errors["company.email"] && (
              <p className={errorClass}>
                {errors["company.email"]}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="companyPhone" className={labelClass}>
                Company Phone (optional)
              </label>
              <input
                id="companyPhone"
                type="tel"
                name="company.phone"
                placeholder="0600000000"
                value={formData.company.phone}
                onChange={handleChange}
                className={inputClass}
              />
              {errors["company.phone"] && (
                <p className={errorClass}>
                  {errors["company.phone"]}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="city" className={labelClass}>
                City (optional)
              </label>
              <input
                id="city"
                type="text"
                name="company.city"
                placeholder="Casablanca"
                value={formData.company.city}
                onChange={handleChange}
                className={inputClass}
              />
              {errors["company.city"] && (
                <p className={errorClass}>
                  {errors["company.city"]}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="address" className={labelClass}>
              Address (optional)
            </label>
            <input
              id="address"
              type="text"
              name="company.address"
              placeholder="Company address"
              value={formData.company.address}
              onChange={handleChange}
              className={inputClass}
            />
            {errors["company.address"] && (
              <p className={errorClass}>
                {errors["company.address"]}
              </p>
            )}
          </div>
        </section>

        {/* Admin information */}
        <section className="space-y-4">
          <h3 className="border-b border-stone-200 pb-2 font-semibold text-slate-900">
            Administrator Information
          </h3>

          <div>
            <label htmlFor="adminName" className={labelClass}>
              Full Name
            </label>
            <input
              id="adminName"
              type="text"
              name="admin.name"
              placeholder="John Doe"
              value={formData.admin.name}
              onChange={handleChange}
              className={inputClass}
            />
            {errors["admin.name"] && (
              <p className={errorClass}>
                {errors["admin.name"]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="adminEmail" className={labelClass}>
              Email Address
            </label>
            <input
              id="adminEmail"
              type="email"
              name="admin.email"
              placeholder="name@company.com"
              value={formData.admin.email}
              onChange={handleChange}
              className={inputClass}
            />
            {errors["admin.email"] && (
              <p className={errorClass}>
                {errors["admin.email"]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="adminPhone" className={labelClass}>
              Phone (optional)
            </label>
            <input
              id="adminPhone"
              type="tel"
              name="admin.phone"
              placeholder="0611111111"
              value={formData.admin.phone}
              onChange={handleChange}
              className={inputClass}
            />
            {errors["admin.phone"] && (
              <p className={errorClass}>
                {errors["admin.phone"]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <PasswordInput
              id="password"
              name="admin.password"
              placeholder="•••••••••••"
              autoComplete="new-password"
              value={formData.admin.password}
              onChange={handleChange}
              className={inputClass}
            />
            {errors["admin.password"] && (
              <p className={errorClass}>
                {errors["admin.password"]}
              </p>
            )}
          </div>
        </section>

        <section className="space-y-3 rounded-lg border border-sky-200 bg-sky-50 p-4 text-sm text-slate-700">
          <p>Client Flex is an academic project intended for educational and demonstration purposes only. It is not intended for commercial or production use. Please use fictional data and do not submit confidential, personal or sensitive business information. Data may be modified or deleted without notice.</p>
          <p><Link to="/privacy" className="font-medium text-sky-700 underline">Privacy Policy</Link></p>
          <label className="flex items-start gap-3 font-medium">
            <input
              type="checkbox"
              required
              checked={formData.acknowledgedEducationalUse}
              onChange={(event) => {
                setFormData((previous) => ({ ...previous, acknowledgedEducationalUse: event.target.checked }));
                setErrors((previous) => ({ ...previous, acknowledgedEducationalUse: undefined }));
              }}
              className="mt-1 accent-sky-600"
            />
            I understand that Client Flex is an educational demonstration and agree to use fictional data only.
          </label>
          {errors.acknowledgedEducationalUse && <p className={errorClass}>{errors.acknowledgedEducationalUse}</p>}
        </section>

        {errors.general && (
          <p className={errorClass}>{errors.general}</p>
        )}

        <button
          disabled={loading}
          type="submit"
          className="w-full rounded-lg bg-sky-300 py-2.5 text-sm font-semibold text-slate-900 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Join Us"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-700">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-sky-700 underline hover:text-sky-800"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default JoinUsForm;
