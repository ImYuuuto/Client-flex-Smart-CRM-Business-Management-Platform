import { useEffect } from "react";
import SettingsLayout from "../components/SettingsLayout";
import CompanyForm from "../components/CompanyForm";
import CompanySkeleton from "../components/CompanySkeleton";
import companyStore from "../stores/companyStore";

export default function Company() {
  const { company, error, getCompany } = companyStore();

  useEffect(() => {
    getCompany();
  }, [getCompany]);

  return (
    <SettingsLayout>
      {error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}{" "}
          <button type="button" onClick={getCompany} className="ml-2 font-medium underline">Retry</button>
        </div>
      ) : company ? (
        <CompanyForm company={company} />
      ) : (
        <CompanySkeleton />
      )}
    </SettingsLayout>
  );
}
