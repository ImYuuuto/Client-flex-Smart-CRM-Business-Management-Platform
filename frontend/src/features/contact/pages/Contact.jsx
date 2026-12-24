import Navbar from "../../../shared/Navbar";

const Contact = () => {
  return (
    <>
      <Navbar/>
      <main className="bg-stone-50">
        {/* Header */}
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            Contact Us
          </h1>
          <p className="mt-3 text-slate-600 max-w-xl">
            Have a question about Client Flex CRM or want to see it in action?
            Send us a message and our team will get back to you within one
            business day.
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 pb-20 grid gap-8 md:grid-cols-3">
          {/* Contact Form */}
          <section className="md:col-span-2 bg-white border border-stone-200 rounded-lg p-8">
            <h2 className="text-xl font-semibold text-slate-900">
              Send a message
            </h2>
            <form className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">
                    Full name
                  </label>
                  <input
                    type="text"
                    placeholder="Jane Cooper"
                    className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-1.5">
                    Email address
                  </label>
                  <input
                    type="email"
                    placeholder="jane@company.com"
                    className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-1.5">
                  Company
                </label>
                <input
                  type="text"
                  placeholder="Acme Inc."
                  className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your team and what you're looking for..."
                  className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 resize-none"
                />
              </div>
              <button
                type="button"
                className="inline-flex items-center rounded-md bg-slate-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition"
              >
                Send message
              </button>
            </form>
          </section>

          {/* Contact Details */}
          <aside className="space-y-6">
            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Email
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                hello@clientflexcrm.com
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Phone
              </h3>
              <p className="mt-2 text-sm text-slate-600">+1 (555) 014-2200</p>
            </div>
            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Office
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                240 Market Street, Suite 1200
                <br />
                San Francisco, CA 94105
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
};

export default Contact;
