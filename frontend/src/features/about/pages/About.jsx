import Navbar from "../../../shared/Navbar";

const About = () => {
  return (
    <>
      <Navbar />
      <main className="bg-stone-50">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            About Us
          </p>
          <h1 className="mt-3 text-4xl font-bold text-slate-900 tracking-tight max-w-2xl">
            Built for businesses that want clarity on every customer.
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl">
            Client Flex CRM was founded on a simple idea: managing customer
            relationships shouldn't require five different tools. We bring your
            database, pipeline, tasks, and analytics together so your team can
            focus on what matters — growing the business.
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 pb-20 space-y-8">
          {/* Mission */}
          <section className="bg-white border border-stone-200 rounded-lg p-8">
            <h2 className="text-xl font-semibold text-slate-900">
              Our mission
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed max-w-3xl">
              We believe every business — regardless of size — deserves a clear
              view of its customers and its revenue. Client Flex CRM is designed
              to be flexible enough for unique sales processes, simple enough to
              adopt in a day, and powerful enough to scale with your team.
            </p>
          </section>

          {/* Values */}
          <section className="grid gap-6 md:grid-cols-3">
            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Clarity first
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Every dashboard, list, and report is designed to surface the
                numbers that actually matter to your business.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Built to flex
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Custom fields, flexible pipelines, and adaptable workflows mean
                the platform fits your process — not the other way around.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Customer obsessed
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                We ship improvements based on real feedback from the teams who
                rely on Client Flex CRM every day.
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-slate-950 rounded-lg p-8 md:p-10 text-white">
            <h2 className="text-2xl font-semibold tracking-tight">
              Ready to see Client Flex CRM in action?
            </h2>
            <p className="mt-2 text-slate-300 max-w-xl">
              Explore the platform or reach out — we'd love to show you how it
              fits your team.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-stone-200 transition">
                Discover features
              </button>
              <button className="rounded-md border border-slate-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-900 transition">
                Contact us
              </button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default About;
