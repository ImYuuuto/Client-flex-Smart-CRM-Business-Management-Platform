import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-relaxed text-slate-700 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p>Client Flex is an academic and portfolio demonstration, not a commercial CRM. Use fictional account and CRM data, and never submit confidential, personal or sensitive business information.</p>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-slate-900">Information stored</h2>
        <p>Registration stores company and user names, email addresses, optional phone and address details, and hashed passwords. CRM features store customer records, tasks, deals, notes and activities, including their assignments and timestamps. A session cookie is used to authenticate requests.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-slate-900">How information is used</h2>
        <p>Information is used to provide the application, authenticate users, manage access within companies and calculate CRM statistics. Shared demonstration accounts are read-only.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-slate-900">Service providers</h2>
        <p>The intended hosting providers are Vercel for the frontend and Render for the backend, TiDB Cloud for database storage, and Resend for email delivery. These services may process request, account or operational information as needed to provide their services.</p>
        <p>Contact form submissions are sent to the project owner by email through Resend. They are not stored in the CRM database. Use a reply address you can access when requesting help or deletion, and do not include passwords or sensitive information.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-slate-900">Retention and deletion</h2>
        <p>As a demonstration, data may be modified or deleted without notice. There is no guaranteed retention period or availability. Hosting logs, backups and email providers may retain information under their own policies.</p>
        <p>To request account or data deletion, use the <Link to="/contact" className="text-sky-700 underline">contact form</Link>. Identify the account without providing a password. The project owner may need to verify account ownership before removing data.</p>
      </section>
    </main>
  );
}
