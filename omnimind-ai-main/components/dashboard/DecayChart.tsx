// Recharts line chart for context decay across snapshots — SSR-guarded with mounted flag
"use client"

import { useState, useEffect, useMemo } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { calcSchemaScore, getDecayStatus } from "@/lib/context-engine"
import type { ContextSnapshot } from "@/lib/types"

interface DecayChartProps {
  snapshots: ContextSnapshot[]
  currentScore: number
}

function chartLabel(iso: string): string {
  return new Date(iso).toLocaleDateString([], { month: "short", day: "numeric" })
}

export function DecayChart({ snapshots, currentScore }: DecayChartProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const chartData = useMemo(() => {
    if (snapshots.length === 0) {
      return [{ label: "Prev", score: currentScore }, { label: "Now", score: currentScore }]
    }
    const pts = [...snapshots].slice(0, 7).reverse().map((s) => ({
      label: chartLabel(s.timestamp),
      score: s.score ?? calcSchemaScore(s.techStack ?? [], s.goals ?? [], s.constraints ?? []),
    }))
    return pts.length === 1 ? [{ label: "Prev", score: pts[0].score }, pts[0]] : pts
  }, [snapshots, currentScore])

  const decay   = getDecayStatus(snapshots)
  const trendColor = decay.status === "improving" ? "#4e9e6e" : decay.status === "decaying" ? "#b05050" : "#606060"
  const trendText  = decay.status === "improving" ? "Your context is improving" : decay.status === "decaying" ? "Context is decaying" : "Context is stable"

  return (
    <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4">
      <div className="mb-3">
        <p className="text-sm font-semibold text-[#ffffff]">Context Decay</p>
        <p className="text-[10px] text-[#606060] mt-0.5">Schema score across last 7 snapshots</p>
      </div>

      {mounted ? (
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={chartData} margin={{ top: 4, right: 6, bottom: 0, left: -28 }}>
            <CartesianGrid stroke="#252525" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 9, fill: "#606060", fontFamily: "Inter, sans-serif" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 50, 100]}
              tick={{ fontSize: 9, fill: "#606060", fontFamily: "Inter, sans-serif" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #3a3a3a", borderRadius: 6, fontSize: 11, color: "#dadada", padding: "5px 10px" }}
              itemStyle={{ color: "#7852ee" }}
              labelStyle={{ color: "#606060", fontSize: 10, marginBottom: 2 }}
              cursor={{ stroke: "#2e2e2e", strokeWidth: 1 }}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#7852ee"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 3, fill: "#7852ee", stroke: "#1e1e1e", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-[120px] rounded-lg bg-[#252525] animate-pulse" />
      )}

      {snapshots.length === 0 && (
        <p className="text-[10px] text-[#606060] mt-1 text-center">
          Take snapshots over time to track decay
        </p>
      )}

      <div className="mt-3 pt-3 border-t border-[#252525] flex items-center gap-1.5">
        <span className="size-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: trendColor }} />
        <p className="text-[11px]" style={{ color: trendColor }}>{trendText}</p>
      </div>
    </div>
  )
}
