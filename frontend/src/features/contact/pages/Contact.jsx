import ContactForm from "../components/ContactForm";

const Contact = () => (
  <div className="bg-stone-50">
    <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">
        Contact Us
      </h1>
      <p className="mt-3 max-w-xl text-slate-600">
        Have a question about Client Flex CRM or feedback about the project?
        Send a message using the form below.
      </p>
    </div>

    <div className="mx-auto max-w-6xl px-6 pb-20">
      <section className="max-w-3xl rounded-lg border border-stone-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-slate-900">Send a message</h2>
        <ContactForm />
      </section>
    </div>
  </div>
);

export default Contact;
