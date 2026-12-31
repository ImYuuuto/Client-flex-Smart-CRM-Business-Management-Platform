import { ChevronRight, Home } from "lucide-react";
import { Link, matchRoutes, useLocation } from "react-router-dom";
import { dashboardRoutes } from "../app/dashboardRoutes";
import customerDetailsStore from "../features/customers/stores/customerDetailsStore";

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const match = matchRoutes(dashboardRoutes, pathname)?.[0];
  const route = match?.route;
  const customerId = route?.path === "/customers/:id" ? match.params.id : null;
  const customerName = customerDetailsStore((state) => {
    if (!customerId || state.customerId !== customerId) return "";
    const customer = state.data?.customer;
    return customer ? [customer.first_name, customer.last_name].filter(Boolean).join(" ") : "";
  });

  if (!route) return null;

  const trail = [{ path: route.path, label: customerName || route.label }];
  if (route.parent) {
    const parent = dashboardRoutes.find((item) => item.path === route.parent);
    if (parent) trail.unshift(parent);
  }
  if (route.path !== "/dashboard") {
    trail.unshift(dashboardRoutes.find((item) => item.path === "/dashboard"));
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-5 min-w-0">
      <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {trail.map(({ path, label }, index) => {
          const isCurrent = index === trail.length - 1;
          const homeIcon = index === 0 && <Home size={16} aria-hidden="true" className="shrink-0" />;

          return (
            <li key={path} className="flex min-w-0 max-w-full items-center gap-2">
              {index > 0 && <ChevronRight size={15} aria-hidden="true" className="shrink-0 text-slate-400" />}
              {isCurrent ? (
                <span aria-current="page" className="flex min-w-0 items-center gap-1.5 font-medium text-slate-900">
                  {homeIcon}<span className="truncate" title={label}>{label}</span>
                </span>
              ) : (
                <Link to={path} className="inline-flex items-center gap-1.5 text-slate-500 hover:text-sky-700 hover:underline">
                  {homeIcon}{label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
