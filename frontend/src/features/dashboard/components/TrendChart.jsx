import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import ChartPanel from "./ChartPanel";
import { bucketLabel, PERIOD_LABELS } from "../utils/dashboardFormat";

const TrendChart = ({ title, name, data, period }) => (
  <ChartPanel
    title={title}
    subtitle={
      period === "all"
        ? "Latest 24 calendar months · UTC"
        : PERIOD_LABELS[period] + " · UTC"
    }
    empty={!data.some((row) => row.count)}
  >
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{ top: 8, right: 12, left: -18, bottom: 8 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#e2e8f0"
        />
        <XAxis
          dataKey="date"
          tickFormatter={bucketLabel}
          tick={{ fontSize: 11 }}
          minTickGap={20}
        />
        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
        <Tooltip labelFormatter={(date) => date + " (UTC)"} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Area
          type="monotone"
          dataKey="count"
          name={name}
          stroke="#0284c7"
          fill="#bae6fd"
          strokeWidth={2}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  </ChartPanel>
);

export default TrendChart;
