import { CheckCircle2, UserRound, UserRoundCog } from "lucide-react";

const roles = [
  {
    icon: UserRoundCog,
    title: "Administrators",
    description: "For business owners and team managers.",
    responsibilities: [
      "Create a company workspace and manage employee accounts.",
      "Assign customers, tasks and deals to team members.",
      "Monitor company-wide performance through dashboard analytics.",
    ],
  },
  {
    icon: UserRound,
    title: "Employees",
    description: "For team members working with customers.",
    responsibilities: [
      "Access assigned customers, tasks and sales opportunities.",
      "Record customer notes and completed interactions.",
      "Follow assigned work and monitor personal performance.",
    ],
  },
];

const AboutRoles = () => (
  <section>
    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
      One workspace, two roles
    </h2>
    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
      Client Flex gives administrators and employees different permissions
      based on their responsibilities within the business.
    </p>
    <div className="mt-5 grid gap-5 md:grid-cols-2">
      {roles.map(({ icon: Icon, title, description, responsibilities }) => (
        <article key={title} className="rounded-xl border border-stone-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-sky-100 p-3 text-sky-700">
              <Icon size={23} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="text-sm text-slate-500">{description}</p>
            </div>
          </div>
          <ul className="mt-5 space-y-3">
            {responsibilities.map((responsibility) => (
              <li key={responsibility} className="flex items-start gap-2 text-sm leading-relaxed text-slate-600">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-sky-600" />
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default AboutRoles;
