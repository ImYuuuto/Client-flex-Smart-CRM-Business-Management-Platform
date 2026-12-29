import DistributionChart from "./DistributionChart";
import { PERIOD_LABELS } from "../utils/dashboardFormat";

const ActivityDistributionChart = ({ data, period }) => (
  <DistributionChart
    title="Activity types"
    subtitle={PERIOD_LABELS[period]}
    data={data}
  />
);

export default ActivityDistributionChart;
