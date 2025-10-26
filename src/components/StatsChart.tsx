import { Card } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface StatsChartProps {
  title: string;
  data: { day: string; value: number }[];
  color: string;
}

export const StatsChart = ({ title, data, color }: StatsChartProps) => {
  return (
    <Card className="p-6 border border-border/50 shadow-card bg-card backdrop-blur-cosmic animate-fade-in hover:shadow-glow transition-all duration-500">
      <div className="shimmer absolute inset-0 rounded-lg" />
      <h3 className="text-lg font-semibold text-foreground mb-4 relative">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.4} />
              <stop offset="95%" stopColor={color} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              backdropFilter: "blur(12px)",
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            fill={`url(#gradient-${color})`}
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};
