import JoinUsForm from "../components/JoinUsForm";
import Logo from "../../../shared/Logo";

const JoinUs = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-6 py-12">
      <div className="mb-8 flex flex-col items-center text-center">
        <Logo variant="light" className="w-64" />

        <p className="mt-2 text-sm text-slate-600">
          Streamline your client workflows and tasks
        </p>
      </div>

      <JoinUsForm />
    </div>
  );
};

export default JoinUs;
