import { LayoutDashboard, ShieldCheck, Users } from "lucide-react";

const principles = [
  {
    icon: LayoutDashboard,
    title: "Clarity first",
    description:
      "Keep customer records, tasks, deals, notes and activity history in one place, with dashboard analytics that help you understand your progress.",
  },
  {
    icon: Users,
    title: "Built for teamwork",
    description:
      "Assign customers and tasks, track sales opportunities and give each team member a clear view of their responsibilities.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy by design",
    description:
      "Each company has a separate workspace. Role-based permissions and company-scoped access help keep business records within the right team.",
  },
];

const AboutPrinciples = () => (
  <section>
    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
      What guides us
    </h2>
    <div className="mt-5 grid gap-5 md:grid-cols-3">
      {principles.map(({ icon: Icon, title, description }) => (
        <article
          key={title}
          className="rounded-xl border border-stone-200 bg-white p-6"
        >
          <Icon size={25} className="text-sky-600" />
          <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {description}
          </p>
        </article>
      ))}
    </div>
  </section>
);

export default AboutPrinciples;
