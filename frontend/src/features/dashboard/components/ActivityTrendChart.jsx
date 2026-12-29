import TrendChart from "./TrendChart";

const ActivityTrendChart = ({ data, period }) => (
  <TrendChart
    title="Activity trend"
    name="Activities"
    data={data}
    period={period}
  />
);

export default ActivityTrendChart;
