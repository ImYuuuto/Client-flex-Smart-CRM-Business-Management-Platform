import { Link } from "react-router-dom";
import Navbar from "../../../shared/Navbar";

const Discover = () => {
  const features = [
    {
      title: "Customer Database",
      description:
        "Keep every contact, company, and conversation in one organized place. Search, segment, and update records in seconds.",
    },
    {
      title: "Sales Pipeline",
      description:
        "Track deals from first touch to closed-won with drag-and-drop stages and clear next steps for your team.",
    },
    {
      title: "Task Management",
      description:
        "Assign follow-ups, set due dates, and never let a hot lead slip through the cracks.",
    },
    {
      title: "Business Analytics",
      description:
        "Understand revenue trends, pipeline health, and team performance with dashboards that update in real time.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-stone-50">
        {/* Hero */}
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-12">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Discover Client Flex CRM
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-slate-900 tracking-tight max-w-2xl">
            One platform to manage customers, sales, and tasks.
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl">
            Client Flex CRM gives growing businesses a single source of truth
            for every customer relationship, deal, and follow-up — without the
            clutter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={"/login"} className="rounded-md bg-slate-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition">
              Log In Now
            </Link>
          </div>
        </div>

        {/* Features + Stats */}
        <div className="max-w-6xl mx-auto px-6 pb-20">
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white border border-stone-200 rounded-lg p-6"
              >
                <h2 className="text-lg font-semibold text-slate-900">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Stats strip */}
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="bg-white border border-stone-200 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-slate-900">10k+</p>
              <p className="mt-1 text-sm text-slate-600">
                Businesses onboarded
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-slate-900">2.5M</p>
              <p className="mt-1 text-sm text-slate-600">Deals tracked</p>
            </div>
            <div className="bg-white border border-stone-200 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-slate-900">99.9%</p>
              <p className="mt-1 text-sm text-slate-600">Platform uptime</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Discover;
