// Dashboard page — composes StatsRow, ContextDebtGauge, ExtensionFeed, DecayChart, SyncStatus, ActiveGoals, QuickExport
"use client"

import { useState, useEffect } from "react"
import { Check, Copy, Terminal, Wind, MessageSquare, Zap, Sparkles } from "lucide-react"
import { useContextDebt } from "@/hooks/useContextDebt"
import { useExportTracker } from "@/hooks/useExportTracker"
import { useToast } from "@/hooks/useToast"
import { generateExport } from "@/lib/context-engine"
import { storageGet, storageSet } from "@/lib/storage"
import { TOOL_CATALOG } from "@/lib/constants"
import { StatsRow } from "@/components/dashboard/StatsRow"
import { ContextDebtGauge } from "@/components/dashboard/ContextDebtGauge"
import { ExtensionFeed } from "@/components/dashboard/ExtensionFeed"
import { DecayChart } from "@/components/dashboard/DecayChart"
import { SyncStatus } from "@/components/dashboard/SyncStatus"
import type { ExportSchema, ToolId, ContextSnapshot, ToolSyncState } from "@/lib/types"

const ICON_MAP: Record<string, React.ElementType> = {
  terminal: Terminal, wind: Wind, "message-square": MessageSquare, zap: Zap, sparkles: Sparkles,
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

function QuickCopyButton({ toolId, schema }: { toolId: ToolId; schema: ExportSchema }) {
  const { toast }       = useToast()
  const { markExported } = useExportTracker()
  const [copied, setCopied] = useState(false)
  const tool = TOOL_CATALOG.find((t) => t.id === toolId)
  const Icon = tool ? (ICON_MAP[tool.iconId] ?? Terminal) : Terminal

  if (!tool) return null

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateExport(schema, toolId))
      markExported(toolId)
      setCopied(true)
      toast(`Copied ${tool.name} context to clipboard`)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast("Copy failed — check clipboard permissions", "error")
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="cursor-pointer flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg border border-[#2e2e2e] bg-[#111111] hover:border-[#3a3a3a] transition-colors group"
    >
      <div className="size-6 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${tool.color}18` }}>
        <Icon size={12} style={{ color: tool.color }} />
      </div>
      <div className="flex-1 text-left min-w-0">
        <p className="text-xs font-semibold text-[#dadada] group-hover:text-[#ffffff] transition-colors leading-none">{tool.name}</p>
        <p className="text-[10px] text-[#606060] mt-0.5 leading-none">{tool.vendor}</p>
      </div>
      <div
        className="flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded border transition-all"
        style={
          copied
            ? { borderColor: "rgba(78,158,110,0.4)", backgroundColor: "rgba(78,158,110,0.1)", color: "#4e9e6e" }
            : { borderColor: `${tool.color}28`, backgroundColor: `${tool.color}10`, color: tool.color }
        }
      >
        {copied ? <Check size={10} /> : <Copy size={10} />}
        {copied ? "Copied" : "Copy"}
      </div>
    </button>
  )
}

interface DashboardViewProps {
  activeTools: Set<ToolId>
  schema: ExportSchema
  onNavigate: (page: string) => void
}

export function DashboardView({ activeTools, schema, onNavigate }: DashboardViewProps) {
  const { result }             = useContextDebt(schema, activeTools)
  const { getToolSyncStatus, getLastExportTime } = useExportTracker()
  const [snapshots, setSnapshots] = useState<ContextSnapshot[]>([])

  useEffect(() => {
    setSnapshots(storageGet<ContextSnapshot[]>("omnimind-snapshots") ?? [])
  }, [])

  const lastSnapshotTime = snapshots.length > 0 ? timeSince(snapshots[0].timestamp) : null

  const syncStates: ToolSyncState[] = TOOL_CATALOG
    .filter((t) => activeTools.has(t.id))
    .map((t) => ({
      toolId: t.id,
      status: getToolSyncStatus(t.id),
      lastExportedAt: getLastExportTime(t.id),
    }))

  const connectedTools = TOOL_CATALOG.filter((t) => activeTools.has(t.id))
  const quickTools     = connectedTools.slice(0, 3)
  const doneGoals      = schema.goals.filter((g) => g.done).length
  const progressPct    = schema.goals.length > 0 ? Math.round((doneGoals / schema.goals.length) * 100) : 0
  const filesTracked   = schema.techStack.length * 3 + 6

  return (
    <div className="space-y-4">
      <StatsRow
        toolsConnected={activeTools.size}
        filesTracked={filesTracked}
        activeGoals={schema.goals.filter((g) => !g.done).length}
        tokensSaved="128k"
      />

      <ContextDebtGauge
        result={result}
        lastSnapshotTime={lastSnapshotTime}
        onFixAction={onNavigate}
      />

      <ExtensionFeed />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DecayChart snapshots={snapshots} currentScore={result.score} />
        <SyncStatus
          tools={TOOL_CATALOG}
          activeToolIds={activeTools}
          syncStates={syncStates}
          onSyncAll={() => onNavigate("exports")}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Active Goals card */}
        <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-[#ffffff]">Active Goals</p>
            <span className="text-xs font-mono text-[#606060]">{doneGoals}/{schema.goals.length} done</span>
          </div>
          <div className="h-1 rounded-full bg-[#252525] overflow-hidden mb-4">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${progressPct}%`, backgroundColor: "#7852ee" }} />
          </div>
          <div className="space-y-2.5">
            {schema.goals.map((g) => (
              <div key={g.id} className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 flex-shrink-0 size-3.5 rounded flex items-center justify-center border transition-colors"
                  style={g.done
                    ? { backgroundColor: "rgba(120,82,238,0.18)", borderColor: "rgba(120,82,238,0.5)", color: "#a882ff" }
                    : { borderColor: "#3a3a3a" }}
                >
                  {g.done && <Check size={8} strokeWidth={3} />}
                </span>
                <span className={`text-[11px] leading-relaxed ${g.done ? "line-through text-[#606060]" : "text-[#a0a0a0]"}`}>
                  {g.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Export card */}
        <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-[#ffffff]">Quick Export</p>
            {quickTools.length > 0 && (
              <span className="text-[10px] text-[#606060] font-mono">
                {quickTools.length} of {activeTools.size} shown
              </span>
            )}
          </div>
          {quickTools.length === 0 ? (
            <div className="py-6 flex flex-col items-center gap-3">
              <p className="text-xs text-[#606060]">No tools connected — connect one to get started</p>
              <button
                onClick={() => onNavigate("exports")}
                className="cursor-pointer text-xs font-medium px-3 py-1.5 rounded-lg border border-[rgba(120,82,238,0.3)] bg-[rgba(120,82,238,0.08)] text-[#a882ff] hover:bg-[rgba(120,82,238,0.15)] transition-colors"
              >
                Connect tools →
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {quickTools.map((t) => (
                <QuickCopyButton key={t.id} toolId={t.id} schema={schema} />
              ))}
              {activeTools.size > 3 && (
                <button
                  onClick={() => onNavigate("exports")}
                  className="cursor-pointer w-full text-[10px] text-[#606060] hover:text-[#a0a0a0] py-1.5 text-center transition-colors"
                >
                  +{activeTools.size - 3} more in Exports →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
