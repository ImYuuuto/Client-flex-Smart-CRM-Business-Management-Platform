import TrendChart from "./TrendChart";

const CustomerGrowthChart = ({ data, period }) => (
  <TrendChart
    title="Customer acquisition"
    name="New customers"
    data={data}
    period={period}
  />
);

export default CustomerGrowthChart;
