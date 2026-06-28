"use client"

import { useState, useEffect, useMemo } from "react"
import { Check, Copy, Terminal, Wind, MessageSquare, Zap, Sparkles } from "lucide-react"
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts"
import { useSchema } from "@/lib/schema-context"
import { useToast } from "@/lib/toast-context"
import { generateExportContent } from "@/lib/export-utils"
import {
  getExported, getToolSyncStatus, getLastExportTime,
  type SyncStatus,
} from "@/lib/export-tracker"
import { calcSchemaScore } from "@/lib/score-utils"
import { StatsRow } from "@/components/StatsRow"
import { ContextDebtScore, type Issue } from "@/components/ContextDebtScore"
import { ExtensionFeed } from "@/components/ExtensionFeed"
import type { TechTag, Goal, Constraint } from "@/lib/schema-context"

// ─── Types ────────────────────────────────────────────────────────────────────

type Snapshot = {
  id: number
  timestamp: string
  projectName: string
  techStack: TechTag[]
  goals: Goal[]
  constraints: Constraint[]
  score?: number
}

type ChartPoint = { label: string; score: number }

// ─── Constants ────────────────────────────────────────────────────────────────

const TOOL_DEFS = [
  { id: "claude",      name: "Claude Code", icon: Terminal,      color: "#f97316", subtitle: "CLAUDE.md" },
  { id: "antigravity", name: "Antigravity", icon: Wind,          color: "#5a8fcc", subtitle: ".antigravityrules" },
  { id: "chatgpt",     name: "ChatGPT",     icon: MessageSquare, color: "#4e9e6e", subtitle: "System prompt" },
  { id: "grok",        name: "Grok",        icon: Zap,           color: "#a882ff", subtitle: "Context block" },
  { id: "gemini",      name: "Gemini",      icon: Sparkles,      color: "#4dd9cf", subtitle: "Gemini context" },
]

const STATUS_CFG: Record<SyncStatus, { label: string; color: string; bg: string; border: string }> = {
  synced: { label: "Synced", color: "#4e9e6e", bg: "rgba(78,158,110,0.08)",  border: "rgba(78,158,110,0.3)" },
  recent: { label: "Recent", color: "#c47f3a", bg: "rgba(196,127,58,0.08)", border: "rgba(196,127,58,0.3)" },
  stale:  { label: "Stale",  color: "#b05050", bg: "rgba(176,80,80,0.08)",  border: "rgba(176,80,80,0.3)" },
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function timeSince(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "just now"
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

function chartLabel(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString([], { month: "short", day: "numeric" })
}

function calcDebt(
  techStack: TechTag[],
  goals: Goal[],
  constraints: Constraint[],
  activeTools: Set<string>,
  sessionExports: Set<string>
): { score: number; issues: Issue[] } {
  const issues: Issue[] = []
  let d = 0

  if (techStack.length === 0) {
    d += 20
    issues.push({ label: "Tech stack is empty — add languages and frameworks", action: "Add tech stack →", page: "context" })
  }
  if (goals.length < 3) {
    d += 15
    issues.push({
      label: `Only ${goals.length} goal${goals.length !== 1 ? "s" : ""} defined — add at least 3`,
      action: "Add goals →",
      page: "context",
    })
  }
  if (constraints.length === 0) {
    d += 15
    issues.push({ label: "No constraints defined — add coding rules", action: "Add constraints →", page: "context" })
  }
  if (activeTools.size === 0) {
    d += 15
    issues.push({ label: "No AI tools connected", action: "Connect a tool →", page: "exports" })
  } else {
    const unexported = [...activeTools].filter((id) => !sessionExports.has(id))
    if (unexported.length > 0) {
      d += unexported.length * 5
      issues.push({
        label: `${unexported.length} tool${unexported.length > 1 ? "s" : ""} not synced this session`,
        action: "Export to tools →",
        page: "exports",
      })
    }
  }

  return { score: Math.max(0, 100 - d), issues }
}

// ─── Quick Copy Button ─────────────────────────────────────────────────────────

function QuickCopyButton({ toolId }: { toolId: string }) {
  const schema = useSchema()
  const showToast = useToast()
  const [copied, setCopied] = useState(false)
  const tool = TOOL_DEFS.find((t) => t.id === toolId)!

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateExportContent(toolId, schema))
      setCopied(true)
      showToast(`Copied ${tool.subtitle} to clipboard`)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast("Copy failed — check clipboard permissions", "error")
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="cursor-pointer flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg border border-[#2e2e2e] bg-[#111111] hover:border-[#3a3a3a] transition-colors group"
    >
      <div className="size-6 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${tool.color}18` }}>
        <tool.icon size={12} style={{ color: tool.color }} />
      </div>
      <div className="flex-1 text-left min-w-0">
        <p className="text-xs font-semibold text-[#dadada] group-hover:text-[#ffffff] transition-colors leading-none">{tool.name}</p>
        <p className="text-[10px] text-[#606060] mt-0.5 leading-none">{tool.subtitle}</p>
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

// ─── Main Component ────────────────────────────────────────────────────────────

export function DashboardView({
  activeTools,
  onNavigate,
}: {
  activeTools: Set<string>
  projectName: string
  onNavigate: (page: string) => void
}) {
  const { goals, techStack, constraints } = useSchema()

  const [mounted,        setMounted]        = useState(false)
  const [snapshots,      setSnapshots]      = useState<Snapshot[]>([])
  const [sessionExports, setSessionExports] = useState<Set<string>>(new Set())
  const [syncStatuses,   setSyncStatuses]   = useState<Record<string, SyncStatus>>({})
  const [exportTimes,    setExportTimes]    = useState<Record<string, string | null>>({})

  useEffect(() => {
    setMounted(true)
    setSessionExports(getExported())
    try {
      setSnapshots(JSON.parse(localStorage.getItem("omnimind-snapshots") ?? "[]"))
    } catch {}
  }, [])

  useEffect(() => {
    const statuses: Record<string, SyncStatus> = {}
    const times: Record<string, string | null> = {}
    ;[...activeTools].forEach((id) => {
      statuses[id] = getToolSyncStatus(id)
      times[id] = getLastExportTime(id)
    })
    setSyncStatuses(statuses)
    setExportTimes(times)
  }, [activeTools])

  const { score, issues } = calcDebt(techStack, goals, constraints, activeTools, sessionExports)
  const lastSnapshotTime  = snapshots.length > 0 ? timeSince(snapshots[0].timestamp) : null
  const schemaScore       = calcSchemaScore(techStack, goals, constraints)

  const chartData: ChartPoint[] = useMemo(() => {
    if (snapshots.length === 0) {
      return [
        { label: "Prev", score: schemaScore },
        { label: "Now",  score: schemaScore },
      ]
    }
    const pts = [...snapshots].slice(0, 7).reverse().map((s) => ({
      label: chartLabel(s.timestamp),
      score: s.score ?? calcSchemaScore(s.techStack ?? [], s.goals ?? [], s.constraints ?? []),
    }))
    return pts.length === 1
      ? [{ label: "Prev", score: pts[0].score }, pts[0]]
      : pts
  }, [snapshots, schemaScore])

  const trend = (() => {
    const first = chartData[0].score
    const last  = chartData[chartData.length - 1].score
    const diff  = last - first
    if (diff > 5)  return { text: "Your context is improving",  color: "#4e9e6e" }
    if (diff < -5) return { text: "Context is decaying",        color: "#b05050" }
    return             { text: "Context is stable",             color: "#606060" }
  })()

  const connectedTools = TOOL_DEFS.filter((t) => activeTools.has(t.id))
  const hasStale       = connectedTools.some((t) => (syncStatuses[t.id] ?? "stale") === "stale")
  const quickTools     = connectedTools.slice(0, 3)
  const doneGoals      = goals.filter((g) => g.done).length
  const progressPct    = goals.length > 0 ? Math.round((doneGoals / goals.length) * 100) : 0

  return (
    <div className="space-y-4">

      {/* Row 1 — Stats strip */}
      <StatsRow toolsConnected={activeTools.size} />

      {/* Row 2 — Context Debt Score */}
      <ContextDebtScore
        score={score}
        issues={issues}
        lastSnapshotTime={lastSnapshotTime}
        onNavigate={onNavigate}
      />

      {/* Extension Feed */}
      <ExtensionFeed />

      {/* Row 3 — Context Decay  +  AI Tool Sync Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Left — Context Decay */}
        <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4">
          <div className="mb-3">
            <p className="text-sm font-semibold text-[#ffffff]">Context Decay</p>
            <p className="text-[10px] text-[#606060] mt-0.5">Schema score across last 7 snapshots</p>
          </div>

          {mounted ? (
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={chartData} margin={{ top: 4, right: 6, bottom: 0, left: -28 }}>
                <CartesianGrid stroke="#252525" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 9, fill: "#606060", fontFamily: "Inter, sans-serif" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 50, 100]}
                  tick={{ fontSize: 9, fill: "#606060", fontFamily: "Inter, sans-serif" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #3a3a3a",
                    borderRadius: 6,
                    fontSize: 11,
                    color: "#dadada",
                    padding: "5px 10px",
                  }}
                  itemStyle={{ color: "#7852ee" }}
                  labelStyle={{ color: "#606060", fontSize: 10, marginBottom: 2 }}
                  cursor={{ stroke: "#2e2e2e", strokeWidth: 1 }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#7852ee"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 3, fill: "#7852ee", stroke: "#1e1e1e", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[120px] rounded-lg bg-[#252525] animate-pulse" />
          )}

          {snapshots.length === 0 && (
            <p className="text-[10px] text-[#606060] mt-1 text-center">
              Take snapshots over time to track decay
            </p>
          )}

          <div className="mt-3 pt-3 border-t border-[#252525] flex items-center gap-1.5">
            <span className="size-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: trend.color }} />
            <p className="text-[11px]" style={{ color: trend.color }}>{trend.text}</p>
          </div>
        </div>

        {/* Right — AI Tool Sync Status */}
        <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4">
          <div className="mb-3">
            <p className="text-sm font-semibold text-[#ffffff]">AI Tool Sync Status</p>
            <p className="text-[10px] text-[#606060] mt-0.5">Freshness of last context export per tool</p>
          </div>

          {connectedTools.length === 0 ? (
            <div className="py-8 flex flex-col items-center gap-3">
              <p className="text-xs text-[#606060]">No tools connected — go to Exports</p>
              <button
                onClick={() => onNavigate("exports")}
                className="cursor-pointer text-xs font-medium px-3 py-1.5 rounded-lg border border-[rgba(120,82,238,0.3)] bg-[rgba(120,82,238,0.08)] text-[#a882ff] hover:bg-[rgba(120,82,238,0.15)] transition-colors"
              >
                Go to Exports →
              </button>
            </div>
          ) : (
            <>
              <div>
                {connectedTools.map((tool) => {
                  const status  = syncStatuses[tool.id] ?? "stale"
                  const lastTs  = exportTimes[tool.id]
                  const freshness = lastTs ? timeSince(lastTs) : "Never exported"
                  const cfg     = STATUS_CFG[status]
                  return (
                    <div
                      key={tool.id}
                      className="flex items-center gap-3 py-2.5 border-b border-[#252525] last:border-0"
                    >
                      <div
                        className="size-6 rounded-md flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${tool.color}18` }}
                      >
                        <tool.icon size={12} style={{ color: tool.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-[#dadada] leading-none">{tool.name}</p>
                        <p className="text-[10px] text-[#606060] mt-0.5">{freshness}</p>
                      </div>
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5 rounded border flex-shrink-0"
                        style={{ color: cfg.color, backgroundColor: cfg.bg, borderColor: cfg.border }}
                      >
                        {cfg.label}
                      </span>
                    </div>
                  )
                })}
              </div>

              {hasStale && (
                <button
                  onClick={() => onNavigate("exports")}
                  className="cursor-pointer w-full mt-3 px-3 py-2 rounded-lg text-xs font-semibold border border-[rgba(120,82,238,0.3)] text-[#a882ff] hover:bg-[rgba(120,82,238,0.08)] transition-colors"
                >
                  Sync all stale tools →
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Row 4 — Active Goals  +  Quick Export */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Left — Active Goals */}
        <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-[#ffffff]">Active Goals</p>
            <span className="text-xs font-mono text-[#606060]">{doneGoals}/{goals.length} done</span>
          </div>

          <div className="h-1 rounded-full bg-[#252525] overflow-hidden mb-4">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%`, backgroundColor: "#7852ee" }}
            />
          </div>

          <div className="space-y-2.5">
            {goals.map((g) => (
              <div key={g.id} className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 flex-shrink-0 size-3.5 rounded flex items-center justify-center border transition-colors"
                  style={
                    g.done
                      ? { backgroundColor: "rgba(120,82,238,0.18)", borderColor: "rgba(120,82,238,0.5)", color: "#a882ff" }
                      : { borderColor: "#3a3a3a" }
                  }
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

        {/* Right — Quick Export */}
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
                <QuickCopyButton key={t.id} toolId={t.id} />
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
