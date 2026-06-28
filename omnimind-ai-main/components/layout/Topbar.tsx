// Pure presentational topbar — breadcrumb, status badge, search, conditional actions
"use client"

import { Search, Camera, RefreshCw } from "lucide-react"
import { NAV_ITEMS } from "@/components/layout/Sidebar"

const VIEW_ACTIONS_VISIBLE = new Set(["dashboard", "context"])

interface TopbarProps {
  projectName: string
  activePage: string
  onSnapshot: () => void
  onSync: () => void
}

export function Topbar({ projectName, activePage, onSnapshot, onSync }: TopbarProps) {
  const viewLabel   = NAV_ITEMS.find((n) => n.id === activePage)?.label ?? "Dashboard"
  const showActions = VIEW_ACTIONS_VISIBLE.has(activePage)

  return (
    <header className="flex items-center gap-4 px-6 h-14 border-b border-[#2e2e2e] bg-[#111111] sticky top-0 z-30 flex-shrink-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm flex-shrink-0">
        <span className="text-[#606060]">OmniMind</span>
        <span className="text-[#606060]">/</span>
        <span className="text-[#a0a0a0]">{projectName}</span>
        <span className="text-[#606060]">/</span>
        <span className="font-medium text-[#ffffff]">{viewLabel}</span>
      </div>

      {/* Active status badge */}
      <div className="flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-md border border-[#2e2e2e] text-[#4e9e6e] bg-[rgba(78,158,110,0.08)]">
        <span className="size-1.5 rounded-full bg-[#4e9e6e] animate-pulse" />
        Active
      </div>

      {/* Search */}
      <div className="relative max-w-56 ml-2">
        <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#606060]" />
        <input
          type="text"
          placeholder="Search context…"
          className="w-full pl-7 pr-3 py-1.5 rounded-lg text-xs bg-[#1e1e1e] border border-[#2e2e2e] text-[#dadada] placeholder:text-[#606060] outline-none hover:border-[#3a3a3a] focus:border-[rgba(120,82,238,0.4)] transition-colors cursor-text"
        />
      </div>

      <div className="flex-1" />

      {showActions && (
        <div className="flex items-center gap-2">
          <button
            onClick={onSnapshot}
            className="cursor-pointer flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] text-[#a0a0a0] hover:border-[#3a3a3a] hover:text-[#dadada] transition-colors"
          >
            <Camera size={12} />
            Snapshot
          </button>
          <button
            onClick={onSync}
            className="cursor-pointer flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] text-[#a0a0a0] hover:border-[#3a3a3a] hover:text-[#dadada] transition-colors"
          >
            <RefreshCw size={12} />
            Sync
          </button>
          <button
            onClick={onSync}
            className="cursor-pointer flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white transition-all hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #7852ee, #9b72ff)" }}
          >
            Regenerate
          </button>
        </div>
      )}
    </header>
  )
}
