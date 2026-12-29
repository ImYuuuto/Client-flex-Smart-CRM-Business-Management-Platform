import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import ChartPanel from "./ChartPanel";
import { chartColors, label } from "../utils/dashboardFormat";

const DistributionChart = ({ title, data, subtitle }) => (
  <ChartPanel title={title} subtitle={subtitle} empty={!data.some((row) => row.count)}>
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data.map((row) => ({ ...row, name: label(row.name) }))} dataKey="count" nameKey="name"
          innerRadius="42%" outerRadius="72%" paddingAngle={2} isAnimationActive={false}>
          {data.map((row, index) => <Cell key={row.name} fill={chartColors[index]} />)}
        </Pie>
        <Tooltip />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  </ChartPanel>
);

export default DistributionChart;
