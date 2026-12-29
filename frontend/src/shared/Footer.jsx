import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full space-y-2 bg-stone-50 px-4 py-6 text-center text-xs text-slate-500">
      <p>© 2026 Client Flex CRM.</p>
      <p>Client Flex is an academic project for educational and demonstration purposes only. Not intended for commercial use.</p>
      <Link to="/privacy" className="inline-block font-medium text-sky-700 underline">Privacy Policy</Link>
    </footer>
  );
}
