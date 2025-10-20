'use client';

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const chartData = [
  { month: 'Jan', visits: 186 },
  { month: 'Fev', visits: 305 },
  { month: 'Mar', visits: 237 },
  { month: 'Avr', visits: 273 },
  { month: 'Mai', visits: 209 },
  { month: 'Juin', visits: 214 },
];

const chartConfig = {
  visits: {
    label: 'Visites',
    color: 'hsl(var(--primary))',
  },
};

export default function DashboardChart() {
  return (
    <div className="h-[300px] w-full">
       <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <AreaChart
          accessibilityLayer
          data={chartData}
          margin={{
            left: 12,
            right: 12,
          }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <defs>
            <linearGradient id="fillVisits" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-visits)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="var(--color-visits)" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <Area
            dataKey="visits"
            type="natural"
            fill="url(#fillVisits)"
            stroke="var(--color-visits)"
            stackId="a"
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
