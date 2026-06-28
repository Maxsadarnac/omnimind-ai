// AI-inferred context tags with refresh action
"use client"

import { RefreshCw } from "lucide-react"

const INFERRED_TAGS = [
  "Inferred: API-heavy project",
  "Inferred: Auth complexity",
  "Inferred: Monorepo structure",
]

interface SmartContextTagsProps {
  onRefresh: () => void
}

export function SmartContextTags({ onRefresh }: SmartContextTagsProps) {
  return (
    <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#606060]">
          AI-inferred context tags
        </p>
        <button
          onClick={onRefresh}
          className="cursor-pointer flex items-center gap-1 text-[10px] text-[#606060] hover:text-[#a0a0a0] transition-colors"
        >
          <RefreshCw size={11} />
          Refresh
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {INFERRED_TAGS.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded border"
            style={{ color: "#a882ff", backgroundColor: "rgba(120,82,238,0.1)", borderColor: "rgba(120,82,238,0.25)" }}
          >
            <span className="size-1.5 rounded-full bg-[#7852ee] flex-shrink-0" />
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
