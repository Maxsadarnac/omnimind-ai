// Live capture feed from OmniMind browser extension
"use client"

import { useToast } from "@/hooks/useToast"
import type { CaptureEvent } from "@/lib/types"

const STATIC_EVENTS: CaptureEvent[] = [
  { id: "1", type: "tech-stack",  label: "Tech stack mention: Next.js 15 + tRPC",                 timestamp: "2m ago",  color: "#4e9e6e" },
  { id: "2", type: "goal",        label: "Goal identified: Migrate auth to Better Auth",           timestamp: "5m ago",  color: "#c47f3a" },
  { id: "3", type: "constraint",  label: "Constraint noted: No direct DB mutations",               timestamp: "8m ago",  color: "#5a8fcc" },
  { id: "4", type: "decision",    label: "Decision logged: Switching from Prisma to Drizzle ORM", timestamp: "12m ago", color: "#7852ee" },
]

interface ExtensionFeedProps {
  events?: CaptureEvent[]
}

export function ExtensionFeed({ events }: ExtensionFeedProps) {
  const { toast } = useToast()
  const items = events && events.length > 0 ? events : STATIC_EVENTS

  return (
    <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#4e9e6e] animate-pulse" />
            <span className="size-1.5 rounded-full bg-[#4e9e6e] opacity-40" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#ffffff] leading-none">Live Capture Feed</p>
            <p className="text-[10px] text-[#606060] mt-0.5 leading-none">
              From OmniMind Extension — Active on ChatGPT
            </p>
          </div>
        </div>
        <button
          onClick={() => toast("Full capture history coming soon", "warning")}
          className="cursor-pointer text-[10px] font-medium text-[#a882ff] hover:text-[#c8a8ff] transition-colors whitespace-nowrap"
        >
          View all captures →
        </button>
      </div>

      {/* Feed items */}
      <div>
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 py-2.5 border-b border-[#252525] last:border-0">
            <span className="size-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-[#dadada] flex-1 leading-snug">{item.label}</span>
            <span className="text-[10px] text-[#606060] flex-shrink-0 tabular-nums">{item.timestamp}</span>
          </div>
        ))}
      </div>

      {/* Status */}
      <p className="text-[10px] text-[#606060] mt-3 pt-3 border-t border-[#252525]">
        OmniMind Extension is running in the background · Capturing from ChatGPT.
      </p>
    </div>
  )
}
