"use client"

import { Info } from "lucide-react"
import { useState } from "react"
import { useSchema } from "@/lib/schema-context"

const DIR_LINES = 13  // visible lines in the static directory snapshot at default expansion
const BASE_TOKENS = 120

function tokenColor(count: number): string {
  if (count < 500) return "#4e9e6e"
  if (count <= 1500) return "#c47f3a"
  return "#b05050"
}

function fmt(n: number): string {
  return `~${n.toLocaleString()}`
}

const TOOLS = [
  { id: "claude",      name: "Claude Code",  overhead: 1.2 },
  { id: "antigravity", name: "Antigravity",  overhead: 1.1 },
  { id: "chatgpt",     name: "ChatGPT",      overhead: 1.0 },
]

export function TokenEstimator() {
  const { techStack, goals, constraints } = useSchema()
  const [showTip, setShowTip] = useState(false)

  const raw =
    BASE_TOKENS +
    techStack.length * 8 +
    goals.length * 12 +
    constraints.length * 10 +
    DIR_LINES * 5

  const counts = TOOLS.map((t) => ({
    ...t,
    tokens: Math.round(raw * t.overhead),
  }))

  return (
    <div
      className="flex-shrink-0 border-b border-[#2e2e2e] bg-[#1e1e1e] px-6 py-3"
    >
      <div className="flex items-center gap-6">
        <span className="text-[11px] font-semibold text-[#606060] uppercase tracking-widest flex-shrink-0">
          Token Estimate
        </span>

        <div className="flex items-center gap-5">
          {counts.map((t) => {
            const color = tokenColor(t.tokens)
            return (
              <div key={t.id} className="flex items-center gap-2">
                <div>
                  <p className="text-sm font-bold leading-none" style={{ color }}>
                    {fmt(t.tokens)}
                  </p>
                  <p className="text-[10px] text-[#606060] mt-0.5 leading-none">{t.name}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="ml-auto flex-shrink-0 relative">
          <button
            className="cursor-pointer flex items-center gap-1 text-[10px] text-[#606060] hover:text-[#a0a0a0] transition-colors"
            onMouseEnter={() => setShowTip(true)}
            onMouseLeave={() => setShowTip(false)}
            onClick={() => setShowTip((v) => !v)}
          >
            <Info size={12} />
            <span>tokens/call</span>
          </button>
          {showTip && (
            <div className="absolute right-0 top-6 z-50 w-56 p-3 rounded-lg border border-[#3a3a3a] bg-[#252525] text-[11px] text-[#a0a0a0] leading-relaxed shadow-xl">
              Fewer tokens = lower API cost per AI call. Claude adds ~20% formatting overhead, Antigravity ~10%, ChatGPT uses the base estimate.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
