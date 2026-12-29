import authStore from "../features/auth/store/authStore";

export default function AuthStatus() {
  const checkingAuth = authStore((state) => state.checkingAuth);
  const authError = authStore((state) => state.authError);
  const checkAuth = authStore((state) => state.checkAuth);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center text-sm text-slate-600">
      {checkingAuth ? (
        <>
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sky-400" />
          <p role="status">Connecting to the server. This may take a moment.</p>
        </>
      ) : (
        <>
          <p role="alert">{authError}</p>
          <button type="button" onClick={checkAuth} className="rounded-lg bg-sky-600 px-4 py-2 font-medium text-white">Retry</button>
        </>
      )}
    </div>
  );
}
