import { Link } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";
import authStore from "../../auth/store/authStore";
import AboutPrinciples from "../components/AboutPrinciples";
import AboutRoles from "../components/AboutRoles";

const About = () => {
  const user = authStore((state) => state.user);
  const checkingAuth = authStore((state) => state.checkingAuth);

  return (
    <div className="bg-stone-50">
      {/* Introduction and mission */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="text-sm font-semibold text-sky-700">About Client Flex</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Built around your customers. Designed for your team.
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-600">
            Client Flex is a CRM for small businesses that need a simpler way to
            manage customer relationships, sales opportunities and daily work.
            It brings everything into one dedicated workspace, so your team
            can stay organized without relying on scattered tools.
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="inline-flex rounded-lg bg-sky-100 p-3 text-sky-700">
            <Building2 size={26} />
          </span>
          <h2 className="mt-5 text-xl font-semibold text-slate-900">Our mission</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Help small teams build stronger customer relationships by making
            their information accessible, their responsibilities clear and
            their business performance easier to understand.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-6 pb-16">
        <AboutPrinciples />
        <AboutRoles />

        {/* Call to action */}
        <section className="rounded-xl bg-slate-950 p-6 text-white sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            Bring your team into one workspace.
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-slate-300">
            Explore Client Flex, create a workspace for your business or learn
            how it can fit your team's daily operations.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!checkingAuth && (
              <Link
                to={user ? "/dashboard" : "/join-us"}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
              >
                {user ? "Go to Dashboard" : "Get Started"}
                <ArrowRight size={17} />
              </Link>
            )}
            <Link
              to="/"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Discover features
            </Link>
            <Link
              to="/contact"
              className="rounded-lg px-5 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-slate-800"
            >
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
