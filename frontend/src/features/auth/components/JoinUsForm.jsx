import { useState } from "react";
import { Link } from "react-router-dom";

const JoinUsForm = () => {
  const [errors, setErrors] = useState({});
  const [loading, setLOading] = useState({});
  const handleChange = (e) => {};
  const handleSubmit = (e) => {};

  return (
    <div className="w-full max-w-md rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-slate-900">Join Us</h2>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="companyName"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="Acme Inc."
            className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-stone-400 outline-none focus:border-sky-400"
            onChange={handleChange}
            name="companyName"
          />
          {errors.companyName && (
            <p className="text-sm font-medium text-red-600">
              {errors.companyName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="John Doe"
            className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-stone-400 outline-none focus:border-sky-400"
            onChange={handleChange}
            name="name"
          />
          {errors.name && (
            <p className="text-sm font-medium text-red-600">{errors.name}</p>
          )}
        </div>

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
          <input
            id="password"
            type="password"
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

        <button
          disabled={loading}
          type="submit"
          className="w-full rounded-lg bg-sky-300 py-2.5 text-sm font-semibold text-slate-900 hover:bg-sky-400"
        >
          {loading ? "Creating account..." : "Join Us"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-700">
        Already have an account?{" "}
        <Link
          to={"/login"}
          className="font-medium text-sky-700 underline hover:text-sky-800"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default JoinUsForm;
