import { BarChart, Bar, Cell, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import ChartPanel from "./ChartPanel";
import { chartColors, label } from "../utils/dashboardFormat";

const DealPipelineChart = ({ data }) => (
  <ChartPanel title="Deal stages" subtitle="Current distribution · number of deals" empty={!data.some((row) => row.count)}>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart layout="vertical" data={data.map((row) => ({ ...row, name: label(row.name) }))}
        margin={{ top: 0, right: 12, left: 4, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
        <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
        <YAxis type="category" dataKey="name" width={88} tick={{ fontSize: 11 }} />
        <Tooltip />
        <Bar dataKey="count" name="Deals" radius={[0, 4, 4, 0]} isAnimationActive={false}>
          {data.map((row, index) => <Cell key={row.name} fill={chartColors[index]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </ChartPanel>
);

export default DealPipelineChart;
