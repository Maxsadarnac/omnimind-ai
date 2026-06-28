// Four metric chips: tools connected, files tracked, active goals, tokens saved
"use client"

import { Plug, FileText, Target, Coins } from "lucide-react"

interface StatsRowProps {
  toolsConnected: number
  filesTracked: number
  activeGoals: number
  tokensSaved: string
}

const CHIPS = [
  { key: "toolsConnected", icon: Plug,     label: "AI Tools Connected", color: "#7852ee" },
  { key: "filesTracked",   icon: FileText, label: "Files Tracked",      color: "#5a8fcc" },
  { key: "activeGoals",    icon: Target,   label: "Active Goals",       color: "#4e9e6e" },
  { key: "tokensSaved",    icon: Coins,    label: "Tokens Saved",       color: "#c4a84f" },
] as const

export function StatsRow({ toolsConnected, filesTracked, activeGoals, tokensSaved }: StatsRowProps) {
  const values: Record<typeof CHIPS[number]["key"], string> = {
    toolsConnected: String(toolsConnected),
    filesTracked:   String(filesTracked),
    activeGoals:    String(activeGoals),
    tokensSaved,
  }

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {CHIPS.map(({ key, icon: Icon, label, color }) => (
        <div
          key={key}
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
              {values[key]}
            </p>
            <p className="text-[10px] text-[#606060] mt-0.5 leading-none">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
