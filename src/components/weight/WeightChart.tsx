"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Dot,
} from "recharts";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import type { WeightEntry } from "@/types";

interface WeightChartProps {
  entries: WeightEntry[];
}

interface TooltipPayload {
  value: number;
  payload: { date: string; weight: number };
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
}) {
  if (active && payload?.length) {
    const { date, weight } = payload[0].payload;
    return (
      <div className="bg-white border border-toss-border rounded-xl px-3 py-2 shadow-card">
        <p className="text-[12px] text-toss-text-tertiary">
          {format(new Date(date), "M월 d일 (eee)", { locale: ko })}
        </p>
        <p className="text-[15px] font-bold text-mint-500">{weight} kg</p>
      </div>
    );
  }
  return null;
}

export function WeightChart({ entries }: WeightChartProps) {
  if (entries.length < 2) {
    return (
      <div className="flex flex-col items-center justify-center h-40 text-center">
        <p className="text-[14px] text-toss-text-tertiary">
          체중 기록이 2개 이상이면 그래프가 나타나요
        </p>
      </div>
    );
  }

  const data = entries.map((e) => ({
    date: e.date,
    weight: e.weight,
    label: format(new Date(e.date), "M/d"),
  }));

  const weights = data.map((d) => d.weight);
  const minW = Math.min(...weights) - 1;
  const maxW = Math.max(...weights) + 1;

  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E8EB" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: "#B0B8C1" }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          domain={[minW, maxW]}
          tick={{ fontSize: 11, fill: "#B0B8C1" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${v}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="weight"
          stroke="#00C896"
          strokeWidth={2.5}
          dot={<Dot r={3} fill="#00C896" strokeWidth={0} />}
          activeDot={{ r: 5, fill: "#00C896", strokeWidth: 2, stroke: "#fff" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
