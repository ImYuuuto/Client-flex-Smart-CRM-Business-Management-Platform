import { Phone, Mail, Users, MessageCircle } from "lucide-react";

export const ACTIVITY_TYPES = [
  {
    value: "call",
    label: "Calls",
    singular: "Call",
    icon: Phone,
    color: "bg-sky-100 text-sky-700",
  },
  {
    value: "email",
    label: "Emails",
    singular: "Email",
    icon: Mail,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    value: "meeting",
    label: "Meetings",
    singular: "Meeting",
    icon: Users,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    value: "other",
    label: "Other",
    singular: "Other",
    icon: MessageCircle,
    color: "bg-slate-100 text-slate-600",
  },
];
