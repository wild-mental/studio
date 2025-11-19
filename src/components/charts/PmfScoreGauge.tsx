'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

interface PmfScoreGaugeProps {
  score: number; // 0 to 100
}

const getScoreColor = (score: number) => {
    if (score < 40) return 'hsl(var(--destructive))';
    if (score < 70) return '#f59e0b'; // amber-500
    return 'hsl(var(--primary))';
}

const getScoreLabel = (score: number) => {
    if (score < 40) return '개선 필요';
    if (score < 70) return '가능성 확인';
    return 'PMF 근접';
}

export function PmfScoreGauge({ score }: PmfScoreGaugeProps) {
  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: 100 - score },
  ];
  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  return (
    <Card className='flex flex-col items-center justify-center text-center'>
        <CardHeader>
            <CardTitle>PMF 진단 점수</CardTitle>
            <CardDescription>{label}</CardDescription>
        </CardHeader>
        <CardContent className="h-48 w-48 relative">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={0}
                    dataKey="value"
                    stroke='none'
                >
                    <Cell fill={color} />
                    <Cell fill="hsl(var(--muted))" />
                </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold" style={{ color }}>
                {score}
                </span>
                <span className="text-lg text-muted-foreground" style={{ color }}>/100</span>
            </div>
        </CardContent>
    </Card>
  );
}
