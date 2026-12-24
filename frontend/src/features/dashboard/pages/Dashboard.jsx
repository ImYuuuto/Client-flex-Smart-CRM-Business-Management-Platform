import authStore from "../../auth/store/authStore";

const Dashboard = () => {
  const user = authStore((state) => state.user);
  const logout = authStore((state) => state.logout);
  const loading = authStore((state) => state.loading);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  return (
    <>
      <div>User: {JSON.stringify(user)}</div>;
      <button className="bg-amber-600" onClick={handleLogout} disabled={loading}>
        {loading ? "Logging out..." : "Logout"}
      </button>
    </>
  );
};

export default Dashboard;
