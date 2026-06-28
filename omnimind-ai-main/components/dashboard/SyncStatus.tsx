// AI tool sync status panel showing freshness per connected tool
"use client"

import { Terminal, Wind, MessageSquare, Zap, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/Badge"
import type { AITool, ToolId, SyncStatus, ToolSyncState } from "@/lib/types"

const ICON_MAP: Record<string, React.ElementType> = {
  terminal: Terminal,
  wind: Wind,
  "message-square": MessageSquare,
  zap: Zap,
  sparkles: Sparkles,
}

function timeSince(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1)  return "just now"
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

const STATUS_VARIANT: Record<SyncStatus, "success" | "warning" | "error"> = {
  synced: "success",
  recent: "warning",
  stale:  "error",
}

const STATUS_LABEL: Record<SyncStatus, string> = {
  synced: "Synced",
  recent: "Recent",
  stale:  "Stale",
}

interface SyncStatusProps {
  tools: AITool[]
  activeToolIds: Set<ToolId>
  syncStates: ToolSyncState[]
  onSyncAll: () => void
}

export function SyncStatus({ tools, activeToolIds, syncStates, onSyncAll }: SyncStatusProps) {
  const connected  = tools.filter((t) => activeToolIds.has(t.id))
  const hasStale   = syncStates.some((s) => s.status === "stale")

  const getSyncState = (toolId: ToolId): ToolSyncState =>
    syncStates.find((s) => s.toolId === toolId) ?? { toolId, status: "stale", lastExportedAt: null }

  return (
    <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4">
      <div className="mb-3">
        <p className="text-sm font-semibold text-[#ffffff]">AI Tool Sync Status</p>
        <p className="text-[10px] text-[#606060] mt-0.5">Freshness of last context export per tool</p>
      </div>

      {connected.length === 0 ? (
        <div className="py-8 flex flex-col items-center gap-3">
          <p className="text-xs text-[#606060]">No tools connected — go to Exports</p>
        </div>
      ) : (
        <>
          <div>
            {connected.map((tool) => {
              const Icon      = ICON_MAP[tool.iconId] ?? Terminal
              const state     = getSyncState(tool.id)
              const freshness = state.lastExportedAt ? timeSince(state.lastExportedAt) : "Never exported"
              return (
                <div key={tool.id} className="flex items-center gap-3 py-2.5 border-b border-[#252525] last:border-0">
                  <div
                    className="size-6 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${tool.color}18` }}
                  >
                    <Icon size={12} style={{ color: tool.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#dadada] leading-none">{tool.name}</p>
                    <p className="text-[10px] text-[#606060] mt-0.5">{freshness}</p>
                  </div>
                  <Badge label={STATUS_LABEL[state.status]} variant={STATUS_VARIANT[state.status]} />
                </div>
              )
            })}
          </div>

          {hasStale && (
            <button
              onClick={onSyncAll}
              className="cursor-pointer w-full mt-3 px-3 py-2 rounded-lg text-xs font-semibold border border-[rgba(120,82,238,0.3)] text-[#a882ff] hover:bg-[rgba(120,82,238,0.08)] transition-colors"
            >
              Sync all stale tools →
            </button>
          )}
        </>
      )}
    </div>
  )
}
