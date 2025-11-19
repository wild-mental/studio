'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

type UnitEconomicsChartProps = {
  data: {
    name: string;
    value: number;
  }[];
  ratio: number;
};

export function UnitEconomicsChart({ data, ratio }: UnitEconomicsChartProps) {
  const isHealthy = ratio >= 3;

  return (
    <Card>
      <CardHeader>
        <div className='flex items-center justify-between'>
            <div>
                <CardTitle>단위 경제성 분석</CardTitle>
                <CardDescription>
                LTV/CAC 비율:{' '}
                <strong className={isHealthy ? 'text-primary' : 'text-destructive'}>
                    {isFinite(ratio) ? ratio.toFixed(2) : 'N/A'}
                </strong>
                </CardDescription>
            </div>
            {!isHealthy && isFinite(ratio) && <Badge variant="destructive">수익성 경고</Badge>}
            {isHealthy && isFinite(ratio) && <Badge className='bg-primary/80 hover:bg-primary'>양호</Badge>}
        </div>
      </CardHeader>
      <CardContent className="h-80 w-full">
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" 
                tickFormatter={(value) =>
                    new Intl.NumberFormat('ko-KR').format(value as number) + '원'
                }
            />
            <YAxis type="category" dataKey="name" width={120} />
            <Tooltip
              formatter={(value) => new Intl.NumberFormat('ko-KR').format(value as number) + '원'}
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Bar dataKey="value" fill="hsl(var(--primary))" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
