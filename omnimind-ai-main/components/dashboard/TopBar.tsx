"use client"

import { Search, GitCommit, RefreshCw, Sparkles } from "lucide-react"

export function TopBar() {
  return (
    <header className="flex items-center gap-4 px-6 h-14 border-b border-[rgba(255,255,255,0.07)] bg-[#0d0d12] sticky top-0 z-30">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm flex-shrink-0">
        <span className="text-[#4e4c6a]">OmniMind</span>
        <span className="text-[#4e4c6a]">/</span>
        <span className="text-[#8a88a8]">omni-api-gateway</span>
        <span className="text-[#4e4c6a]">/</span>
        <span className="font-medium text-[#eeedf8]">Context Hub</span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-xs ml-4">
        <div className="relative">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#4e4c6a]" />
          <input
            type="text"
            placeholder="Search context…"
            className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs bg-[#13131a] border border-[rgba(255,255,255,0.07)] text-[#eeedf8] placeholder:text-[#4e4c6a] outline-none focus:border-[rgba(120,82,238,0.4)] focus:bg-[rgba(120,82,238,0.05)] transition-all"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] font-mono text-[#4e4c6a] bg-[rgba(255,255,255,0.05)] px-1 py-0.5 rounded">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="flex-1" />

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Commit hash */}
        <div className="hidden md:flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-[#13131a] border border-[rgba(255,255,255,0.07)] text-[#4e4c6a]">
          <GitCommit size={11} />
          <span>a3f9c12</span>
        </div>

        {/* Sync status */}
        <div className="flex items-center gap-1.5 text-[11px] px-2.5 py-1.5 rounded-lg bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] text-[#34d399]">
          <RefreshCw size={11} />
          <span className="hidden sm:inline">Synced</span>
        </div>

        {/* Generate context button */}
        <button className="flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-lg text-white transition-all duration-150 hover:opacity-90 active:scale-95"
          style={{ background: "linear-gradient(135deg, #7852ee, #a882ff)" }}
        >
          <Sparkles size={11} />
          <span className="hidden sm:inline">Regenerate</span>
        </button>
      </div>
    </header>
  )
}
