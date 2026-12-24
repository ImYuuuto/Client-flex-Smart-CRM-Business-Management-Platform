import Navbar from "../../../shared/Navbar";
import JoinUsForm from "../components/JoinUsForm";

const JoinUs = () => {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-6 py-12">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Task Flow CRM</h1>
          <p className="mt-2 text-sm text-slate-600">
            Streamline your client workflows and tasks
          </p>
        </div>
        <JoinUsForm />
      </div>
    </>
  );
};

export default JoinUs;
