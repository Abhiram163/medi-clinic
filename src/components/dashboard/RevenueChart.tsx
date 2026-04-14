import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CHART_COLORS } from '@/utils/constants';

interface RevenueChartProps {
  data: { dept_name: string; collected: number; outstanding: number }[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="glass-card p-5">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Revenue by Department</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="dept_name" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
          <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--popover)',
              border: '1px solid var(--border)',
              borderRadius: '0.75rem',
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="collected" fill={CHART_COLORS[0]} radius={[4, 4, 0, 0]} name="Collected" />
          <Bar dataKey="outstanding" fill={CHART_COLORS[2]} radius={[4, 4, 0, 0]} name="Outstanding" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
