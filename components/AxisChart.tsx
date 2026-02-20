"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export interface AxisData {
  value: number;
  risk: number;
  stability: number;
  growth: number;
  liquidity: number;
}

const AXIS_LABELS: Record<string, string> = {
  value: "Value",
  risk: "Risk",
  stability: "Stability",
  growth: "Growth",
  liquidity: "Liquidity",
};

export default function AxisChart({ axis }: { axis: AxisData }) {
  const data = Object.entries(axis).map(([key, value]) => ({
    subject: AXIS_LABELS[key] ?? key,
    score: Math.round(value),
    fullMark: 100,
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} />
          <Radar
            name="Score"
            dataKey="score"
            stroke="#27272a"
            fill="#27272a"
            fillOpacity={0.3}
          />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
