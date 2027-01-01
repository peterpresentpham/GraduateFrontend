import {
  CartesianGrid,
  Legend,
  Line,
  LineChart as Chart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { BarSeries } from './BarChart';
import { AXIS, ChartFrame, GRID, TOOLTIP } from './ChartFrame';

interface Props {
  title: string;
  data: ({ label: string } & Record<string, string | number>)[];
  labelName: string;
  series: [BarSeries, BarSeries];
  domain: [number, number];
}

export function LineChart({ title, data, labelName, series, domain }: Props) {
  return (
    <ChartFrame
      title={title}
      isEmpty={data.length === 0}
      table={{
        headers: [labelName, ...series.map(({ name }) => name)],
        rows: data.map((item) => [item.label, ...series.map(({ key }) => item[key] ?? 0)]),
      }}
    >
      <ResponsiveContainer width="100%" height={280}>
        <Chart data={data} margin={{ top: 20, right: 16, bottom: 0, left: -12 }}>
          <CartesianGrid {...GRID} />
          <XAxis dataKey="label" {...AXIS} />
          <YAxis {...AXIS} axisLine={false} domain={domain} tickCount={domain[1] + 1} />
          <Tooltip {...TOOLTIP} cursor={{ stroke: 'var(--primary-400)' }} />
          <Legend
            itemSorter={null}
            formatter={(name) => <span className="text-primary-900">{name}</span>}
            iconType="circle"
            iconSize={10}
          />
          {series.map(({ key, name }, index) => (
            <Line
              key={key}
              dataKey={key}
              name={name}
              stroke={`var(--series-${index + 1})`}
              strokeWidth={2}
              dot={{
                r: 5,
                fill: `var(--series-${index + 1})`,
                stroke: 'var(--primary-100)',
                strokeWidth: 2,
              }}
              isAnimationActive={false}
            />
          ))}
        </Chart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}
