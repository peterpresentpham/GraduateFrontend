import {
  Bar,
  BarChart as Chart,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AXIS, ChartFrame, GRID, TOOLTIP } from './ChartFrame';

export interface BarSeries {
  key: string;
  name: string;
}

interface Props {
  title: string;
  data: ({ label: string; hint?: string } & Record<string, string | number | undefined>)[];
  labelName: string;
  /** One series, or two that are stacked. */
  series: [BarSeries] | [BarSeries, BarSeries];
  domain?: [number, number];
}

/** Columns in a fixed order. `hint` is the full text behind a short axis label. */
export function BarChart({ title, data, labelName, series, domain }: Props) {
  const isStacked = series.length > 1;
  const isEmpty = !data.some((item) => series.some(({ key }) => Number(item[key]) > 0));
  const nameOf = (item: Props['data'][number]) => item.hint ?? item.label;
  return (
    <ChartFrame
      title={title}
      isEmpty={isEmpty}
      table={{
        headers: [labelName, ...series.map(({ name }) => name)],
        rows: data.map((item) => [nameOf(item), ...series.map(({ key }) => item[key] ?? 0)]),
      }}
    >
      <ResponsiveContainer width="100%" height={280}>
        <Chart data={data} margin={{ top: 20, right: 8, bottom: 0, left: -12 }}>
          <CartesianGrid {...GRID} />
          <XAxis dataKey="label" {...AXIS} />
          <YAxis {...AXIS} axisLine={false} domain={domain} allowDecimals={Boolean(domain)} />
          <Tooltip
            {...TOOLTIP}
            labelFormatter={(label) => {
              const item = data.find((entry) => entry.label === label);
              return item ? nameOf(item) : label;
            }}
          />
          {isStacked && (
            <Legend
              itemSorter={null}
              formatter={(name) => <span className="text-primary-900">{name}</span>}
              iconType="circle"
              iconSize={10}
            />
          )}
          {series.map(({ key, name }, index) => (
            <Bar
              key={key}
              dataKey={key}
              name={name}
              stackId={isStacked ? 'stack' : undefined}
              fill={`var(--series-${index + 1})`}
              // Keeps stacked parts visibly apart.
              stroke={isStacked ? 'var(--primary-100)' : undefined}
              strokeWidth={isStacked ? 2 : 0}
              maxBarSize={24}
              radius={index === series.length - 1 ? [4, 4, 0, 0] : 0}
              isAnimationActive={false}
            >
              {!isStacked && (
                <LabelList dataKey={key} position="top" fill="var(--primary-900)" fontSize={13} />
              )}
            </Bar>
          ))}
        </Chart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}
