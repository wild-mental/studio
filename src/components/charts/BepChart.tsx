'use client';

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

type BepChartProps = {
  data: {
    customers: number;
    '매출': number;
    '총 비용': number;
  }[];
  bepUnits: number;
};

export function BepChart({ data, bepUnits }: BepChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>손익분기점(BEP) 분석</CardTitle>
        <CardDescription>
          예상 손익분기점은 고객 약{' '}
          <strong className="text-primary">{isFinite(bepUnits) ? Math.ceil(bepUnits) : 'N/A'}</strong>
          명입니다.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-80 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="customers" unit="명" />
            <YAxis
              tickFormatter={(value) =>
                new Intl.NumberFormat('ko-KR', {
                  notation: 'compact',
                  compactDisplay: 'short',
                }).format(value as number)
              }
            />
            <Tooltip
              formatter={(value) => new Intl.NumberFormat('ko-KR').format(value as number) + '원'}
              labelFormatter={(label) => `${label}명`}
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Area type="monotone" dataKey="매출" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRevenue)" />
            <Area type="monotone" dataKey="총 비용" stroke="hsl(var(--destructive))" fillOpacity={1} fill="url(#colorCost)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
