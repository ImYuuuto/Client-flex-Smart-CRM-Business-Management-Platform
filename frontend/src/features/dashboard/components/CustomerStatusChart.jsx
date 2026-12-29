import DistributionChart from "./DistributionChart";

const CustomerStatusChart = ({ data }) => (
  <DistributionChart title="Customer status" subtitle="Current status · all accessible customers" data={data} />
);

export default CustomerStatusChart;
