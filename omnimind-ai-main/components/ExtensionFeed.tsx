"use client"

import { useEffect, useState, useCallback } from "react"
import { RefreshCw } from "lucide-react"
import { useSchema } from "@/lib/schema-context"
import { useToast } from "@/lib/toast-context"

type FeedEvent = {
  icon?: string
  color: "green" | "amber" | "blue" | "violet" | string
  text: string
  time: string
}

const COLOR_MAP: Record<string, string> = {
  green: "#4e9e6e",
  amber: "#c47f3a",
  blue: "#5a8fcc",
  violet: "#7852ee",
}

function colorFor(c: string): string {
  return COLOR_MAP[c] ?? c ?? "#606060"
}

export function ExtensionFeed() {
  const { projectName, techStack, goals, constraints } = useSchema()
  const showToast = useToast()
  const [items, setItems] = useState<FeedEvent[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/simulate-feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectName, techStack, goals, constraints }),
      })
      if (!res.ok) throw new Error("request failed")
      const data = await res.json()
      setItems(Array.isArray(data.events) ? data.events : [])
    } catch {
      showToast("Could not refresh capture feed", "error")
    } finally {
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectName, techStack, goals, constraints])

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
              AI-generated from OmniMind Extension captures
            </p>
          </div>
        </div>
        <button
          onClick={load}
          disabled={loading}
          className="cursor-pointer flex items-center gap-1 text-[10px] font-medium text-[#a882ff] hover:text-[#c8a8ff] transition-colors whitespace-nowrap disabled:opacity-50"
        >
          <RefreshCw size={11} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Feed items */}
      <div>
        {loading && items.length === 0 ? (
          [0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 py-2.5 border-b border-[#252525] last:border-0">
              <span className="size-2 rounded-full flex-shrink-0 bg-[#2e2e2e]" />
              <span className="h-3 flex-1 rounded bg-[#252525] animate-pulse" />
              <span className="h-3 w-10 rounded bg-[#252525] animate-pulse" />
            </div>
          ))
        ) : items.length === 0 ? (
          <p className="text-xs text-[#606060] py-4 text-center">No captures yet — hit refresh.</p>
        ) : (
          items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 py-2.5 border-b border-[#252525] last:border-0"
            >
              <span
                className="size-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: colorFor(item.color) }}
              />
              <span className="text-xs text-[#dadada] flex-1 leading-snug">
                {item.icon ? `${item.icon} ` : ""}{item.text}
              </span>
              <span className="text-[10px] text-[#606060] flex-shrink-0 tabular-nums">{item.time}</span>
            </div>
          ))
        )}
      </div>

      {/* Status line */}
      <p className="text-[10px] text-[#606060] mt-3 pt-3 border-t border-[#252525]">
        OmniMind Extension is running in the background · Capturing live context.
      </p>
    </div>
  )
}
