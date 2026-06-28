"use client"

import { useSchema } from "@/lib/schema-context"
import { Plug, FileText, Target, Coins } from "lucide-react"

const TOKENS_SAVED = "128k"

export function StatsRow({ toolsConnected }: { toolsConnected: number }) {
  const { goals, techStack } = useSchema()
  const activeGoals = goals.filter((g) => !g.done).length

  const chips = [
    {
      icon: Plug,
      label: "AI Tools Connected",
      value: String(toolsConnected),
      color: "#7852ee",
    },
    {
      icon: FileText,
      label: "Files Tracked",
      value: String(techStack.length * 3 + 6),
      color: "#5a8fcc",
    },
    {
      icon: Target,
      label: "Active Goals",
      value: String(activeGoals),
      color: "#4e9e6e",
    },
    {
      icon: Coins,
      label: "Tokens Saved",
      value: TOKENS_SAVED,
      color: "#c4a84f",
    },
  ]

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {chips.map(({ icon: Icon, label, value, color }) => (
        <div
          key={label}
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] hover:border-[#3a3a3a] transition-colors"
        >
          <div
            className="size-6 rounded-md flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${color}18` }}
          >
            <Icon size={12} style={{ color }} />
          </div>
          <div>
            <p className="text-xs font-bold leading-none" style={{ color }}>
              {value}
            </p>
            <p className="text-[10px] text-[#606060] mt-0.5 leading-none">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
