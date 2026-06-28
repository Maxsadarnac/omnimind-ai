"use client"

import { useState } from "react"
import { CheckCircle2, GitBranch } from "lucide-react"
import { useToast } from "@/lib/toast-context"

export function GitHubBanner() {
  const [connected, setConnected] = useState(false)
  const showToast = useToast()

  if (connected) {
    return (
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full border border-[rgba(78,158,110,0.35)] bg-[rgba(78,158,110,0.08)] text-[#4e9e6e]">
          <CheckCircle2 size={12} />
          GitHub: omni-api-gateway connected
        </span>
        <button
          onClick={() => setConnected(false)}
          className="cursor-pointer text-[10px] text-[#606060] hover:text-[#a0a0a0] transition-colors"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4 flex items-center gap-4">
      <div className="size-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#252525] border border-[#3a3a3a]">
        <GitBranch size={16} className="text-[#a0a0a0]" />
      </div>

      <p className="flex-1 text-xs text-[#a0a0a0] leading-relaxed">
        Connect a GitHub repository to auto-sync your file tree and detect stack changes in real time.
      </p>

      <button
        onClick={() => {
          showToast("GitHub integration coming soon", "info")
          setConnected(true)
        }}
        className="cursor-pointer flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90 active:scale-95"
        style={{ background: "linear-gradient(135deg, #7852ee, #9b72ff)" }}
      >
        Connect repo →
      </button>
    </div>
  )
}
