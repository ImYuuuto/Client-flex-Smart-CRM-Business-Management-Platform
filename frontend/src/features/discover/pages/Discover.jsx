import { Link } from "react-router-dom";
import {
  Users,
  ClipboardList,
  UserRoundCog,
  ChartNoAxesCombined,
  ArrowRight,
  CheckCircle2,
  Building2,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";
import authStore from "../../auth/store/authStore";

const Discover = () => {
  const user = authStore((state) => state.user);
  const checkingAuth = authStore((state) => state.checkingAuth);

  const features = [
    {
      icon: Users,
      title: "Customer Management",
      description:
        "Organize customer information and keep track of your business relationships in one centralized workspace.",
    },
    {
      icon: ClipboardList,
      title: "Task Management",
      description:
        "Assign tasks, set priorities and deadlines, and monitor your team's daily activities.",
    },
    {
      icon: UserRoundCog,
      title: "Team Management",
      description:
        "Manage employee accounts, assign responsibilities and control access to your company's workspace.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Sales Management",
      description:
        "Keep track of business opportunities and manage your sales process from initial contact to closing.",
    },
  ];

  const benefits = [
    {
      icon: Building2,
      title: "Dedicated Workspace",
      description: "A separate workspace for your business.",
    },
    {
      icon: ShieldCheck,
      title: "Role-Based Access",
      description: "Different permissions for admins and employees.",
    },
    {
      icon: LayoutDashboard,
      title: "Centralized Management",
      description: "Your business operations in one place.",
    },
  ];

  const stats = [
    { label: "Total Tasks", value: 12, color: "text-slate-900" },
    { label: "Pending", value: 5, color: "text-amber-600" },
    { label: "Completed", value: 7, color: "text-emerald-600" },
    { label: "Overdue", value: 2, color: "text-rose-600" },
  ];

  const sampleTasks = [
    {
      title: "Follow up with customer",
      status: "Pending",
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Prepare quotation",
      status: "Pending",
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Update customer record",
      status: "Completed",
      color: "bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <div className="bg-stone-50">
      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-sky-700">
            CRM for small businesses
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Your business.
            <br />
            Your customers.
            <br />
            <span className="text-sky-600">One workspace.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 md:text-lg">
            Client Flex helps small businesses organize customer relationships,
            manage their teams and stay on top of everyday business operations.
          </p>

          {!checkingAuth && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={user ? "/dashboard" : "/join-us"}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                {user ? "Go to Dashboard" : "Get Started"}
                <ArrowRight size={17} />
              </Link>

              {!user && (
                <Link
                  to="/login"
                  className="rounded-lg border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-stone-100"
                >
                  Log In
                </Link>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-sky-600" />
              Simple to use
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-sky-600" />
              Built for small teams
            </span>
          </div>
        </div>

        {/* Illustrative Dashboard Preview */}
        <div>
          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xl shadow-slate-200/60">
            <div className="flex items-center gap-2 border-b border-stone-200 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

              <span className="ml-3 text-xs text-slate-400">
                Client Flex — Workspace
              </span>
            </div>

            <div className="flex min-h-80">
              {/* Preview Sidebar */}
              <div className="hidden w-36 shrink-0 bg-slate-950 p-4 sm:block">
                <p className="font-bold text-white">
                  Client <span className="text-sky-400">Flex</span>
                </p>

                <div className="mt-8 space-y-3 text-xs text-slate-400">
                  <p className="px-2">Overview</p>
                  <p className="px-2">Customers</p>

                  <p className="rounded-md bg-slate-800 px-2 py-2 text-sky-300">
                    Tasks
                  </p>

                  <p className="px-2">Employees</p>
                </div>
              </div>

              {/* Preview Content */}
              <div className="min-w-0 flex-1 bg-stone-50 p-4">
                <h2 className="font-semibold text-slate-900">
                  Task Management
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Illustrative sample data for a demonstration workspace.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-stone-200 bg-white p-3"
                    >
                      <p className="text-xs text-slate-500">{stat.label}</p>

                      <p className={`mt-1 text-2xl font-bold ${stat.color}`}>
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 overflow-hidden rounded-lg border border-stone-200 bg-white">
                  <p className="border-b border-stone-200 p-3 text-xs font-semibold text-slate-700">
                    Recent Tasks
                  </p>

                  {sampleTasks.map((task) => (
                    <div
                      key={task.title}
                      className="flex items-center justify-between gap-2 border-b border-stone-100 p-3 last:border-0"
                    >
                      <span className="text-xs text-slate-600">
                        {task.title}
                      </span>

                      <span
                        className={`rounded-full px-2 py-1 text-[10px] font-medium ${task.color}`}
                      >
                        {task.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-slate-400">
            Illustrative workspace preview
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-4">
              <div className="rounded-lg bg-sky-50 p-3 text-sky-600">
                <benefit.icon size={22} />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  {benefit.title}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-600">
            Platform Features
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Everything your business needs
          </h2>

          <p className="mt-4 text-slate-500">
            A centralized workspace designed to simplify how small businesses
            manage their daily operations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-stone-200 bg-white p-6 transition hover:border-sky-300 hover:shadow-sm"
            >
              <div className="inline-flex rounded-lg bg-sky-50 p-3 text-sky-600">
                <feature.icon size={24} />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-2xl bg-slate-950 px-6 py-14 text-center md:px-12">
          <h2 className="text-3xl font-bold text-white">
            Ready to organize your business?
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-slate-400">
            Bring your customers, employees and daily tasks together in one
            dedicated workspace.
          </p>

          {!checkingAuth && (
            <Link
              to={user ? "/dashboard" : "/join-us"}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              {user ? "Open Your Workspace" : "Create Your Workspace"}
              <ArrowRight size={17} />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Discover;
