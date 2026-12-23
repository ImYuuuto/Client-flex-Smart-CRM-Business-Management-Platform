import authStore from "../../auth/store/authStore";

const Dashboard = () => {
  const user = authStore((state) => state.user);

  return <div>User: {JSON.stringify(user)}</div>;
};

export default Dashboard;
