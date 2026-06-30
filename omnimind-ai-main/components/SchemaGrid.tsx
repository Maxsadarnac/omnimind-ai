"use client"

import { useState, useEffect } from "react"
import { Layers, Target, Shield, FolderTree, Plus, Check, X, ChevronRight, RefreshCw } from "lucide-react"
import { useSchema, type TechTag, type Goal, type Constraint } from "@/lib/schema-context"
import { useToast } from "@/lib/toast-context"

/* ── Tag color by keyword ── */
const TAG_COLOR = (label: string): string => {
  const l = label.toLowerCase()
  if (/typescript|\.ts$/.test(l)) return "#5a8fcc"
  if (/css|tailwind|sass|scss/.test(l)) return "#b05fa0"
  if (/json|yaml|toml/.test(l)) return "#c4a84f"
  if (/next\.?js|react|vue|svelte|nuxt/.test(l)) return "#61dafb"
  if (/postgres|mysql|sqlite|mongo/.test(l)) return "#336791"
  if (/redis|memcache/.test(l)) return "#dc382d"
  if (/node|deno|bun/.test(l)) return "#68a063"
  if (/golang|^go$/.test(l)) return "#00acd7"
  if (/python|django|flask/.test(l)) return "#ffd43b"
  if (/rust/.test(l)) return "#ce422b"
  if (/trpc|graphql/.test(l)) return "#e535ab"
  if (/zod|drizzle|prisma/.test(l)) return "#c4a84f"
  return "#a0a0a0"
}

const SEV_STYLE = {
  high:   { text: "#b05050", bg: "rgba(176,80,80,0.12)",   border: "rgba(176,80,80,0.3)" },
  medium: { text: "#c47f3a", bg: "rgba(196,127,58,0.12)",  border: "rgba(196,127,58,0.3)" },
  low:    { text: "#5a8fcc", bg: "rgba(90,143,204,0.12)",  border: "rgba(90,143,204,0.3)" },
}

/* ── File tree ── */
type TreeNode = { name: string; type: "dir" | "file"; ext?: string; children?: TreeNode[] }

const FILE_TREE: TreeNode[] = [
  { name: "app", type: "dir", children: [
    { name: "api", type: "dir", children: [
      { name: "chat", type: "dir", children: [{ name: "route.ts", type: "file", ext: "ts" }] },
      { name: "context", type: "dir", children: [{ name: "route.ts", type: "file", ext: "ts" }] },
    ]},
    { name: "layout.tsx", type: "file", ext: "tsx" },
    { name: "page.tsx", type: "file", ext: "tsx" },
    { name: "globals.css", type: "file", ext: "css" },
  ]},
  { name: "components", type: "dir", children: [
    { name: "dashboard", type: "dir", children: [
      { name: "Sidebar.tsx", type: "file", ext: "tsx" },
      { name: "TopBar.tsx", type: "file", ext: "tsx" },
    ]},
    { name: "ui", type: "dir", children: [
      { name: "button.tsx", type: "file", ext: "tsx" },
    ]},
  ]},
  { name: "lib", type: "dir", children: [
    { name: "schema-context.tsx", type: "file", ext: "tsx" },
    { name: "toast-context.tsx", type: "file", ext: "tsx" },
  ]},
]

const EXT_COLOR: Record<string, string> = {
  ts: "#5a8fcc", tsx: "#7852ee", css: "#b05fa0", json: "#c4a84f",
  md: "#a0a0a0", js: "#c4a84f", jsx: "#61dafb",
}

function TreeItem({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  const [open, setOpen] = useState(depth === 0)
  const color = node.ext ? (EXT_COLOR[node.ext] ?? "#a0a0a0") : "#c47f3a"

  return (
    <div>
      <button
        className="cursor-pointer w-full flex items-center gap-1.5 py-[3px] rounded hover:bg-[#252525] transition-colors text-left group"
        style={{ paddingLeft: `${depth * 14 + 4}px` }}
        onClick={() => node.type === "dir" && setOpen(!open)}
      >
        {node.type === "dir" ? (
          <ChevronRight
            size={10}
            className={`text-[#606060] transition-transform duration-150 flex-shrink-0 ${open ? "rotate-90" : ""}`}
          />
        ) : (
          <span className="w-[10px] flex-shrink-0" />
        )}

        {node.type === "dir" ? (
          <span className="text-[10px]">📁</span>
        ) : (
          <span
            className="text-[9px] font-bold font-mono px-1 py-px rounded leading-none flex-shrink-0"
            style={{ color, backgroundColor: `${color}18` }}
          >
            {node.ext?.toUpperCase()}
          </span>
        )}

        <span
          className={`text-[11px] font-mono truncate ${
            node.type === "dir"
              ? "text-[#dadada] font-medium"
              : "text-[#a0a0a0] group-hover:text-[#dadada]"
          }`}
          style={node.type === "file" ? { color } : undefined}
        >
          {node.name}
        </span>
      </button>

      {node.type === "dir" && open && node.children?.map((child) => (
        <TreeItem key={child.name} node={child} depth={depth + 1} />
      ))}
    </div>
  )
}

/* ── Card shell ── */
function Card({
  icon: Icon,
  title,
  count,
  accentColor,
  children,
}: {
  icon: React.ElementType
  title: string
  count: string | number
  accentColor: string
  children: React.ReactNode
}) {
  return (
    <div className="relative rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4 flex flex-col hover:border-[#3a3a3a] transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="size-6 rounded-md flex items-center justify-center"
            style={{ backgroundColor: `${accentColor}18`, border: `1px solid ${accentColor}28` }}
          >
            <Icon size={12} style={{ color: accentColor }} />
          </div>
          <span className="text-sm font-semibold text-[#ffffff]">{title}</span>
        </div>
        <span
          className="text-[10px] font-mono px-2 py-0.5 rounded"
          style={{ color: accentColor, backgroundColor: `${accentColor}15` }}
        >
          {count}
        </span>
      </div>
      {children}
    </div>
  )
}

/* ── Tech Stack ── */
function TechStackCard() {
  const { techStack, setTechStack } = useSchema()
  const [adding, setAdding] = useState(false)
  const [input, setInput] = useState("")

  const add = () => {
    if (!input.trim()) return
    setTechStack([...techStack, { id: Date.now(), label: input.trim() }])
    setInput("")
    setAdding(false)
  }

  return (
    <Card icon={Layers} title="Tech Stack" count={techStack.length} accentColor="#7852ee">
      <div className="flex flex-wrap gap-1.5">
        {techStack.map((t) => {
          const color = TAG_COLOR(t.label)
          return (
            <span
              key={t.id}
              className="group/tag flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded border"
              style={{ color, borderColor: `${color}30`, backgroundColor: `${color}12` }}
            >
              {t.label}
              <button
                onClick={() => setTechStack(techStack.filter((x) => x.id !== t.id))}
                className="cursor-pointer opacity-0 group-hover/tag:opacity-70 hover:!opacity-100 transition-opacity ml-0.5"
              >
                <X size={9} />
              </button>
            </span>
          )
        })}

        {adding ? (
          <div className="flex items-center gap-1">
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") add()
                if (e.key === "Escape") { setAdding(false); setInput("") }
              }}
              placeholder="React, Go…"
              className="cursor-text text-[11px] w-24 px-2 py-0.5 rounded border border-[rgba(120,82,238,0.4)] bg-[#252525] text-[#dadada] placeholder:text-[#606060] outline-none"
            />
            <button onClick={add} className="cursor-pointer text-[#4e9e6e] hover:opacity-80 transition-opacity">
              <Check size={12} />
            </button>
            <button onClick={() => { setAdding(false); setInput("") }} className="cursor-pointer text-[#b05050] hover:opacity-80 transition-opacity">
              <X size={12} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="cursor-pointer flex items-center gap-0.5 text-[11px] px-2 py-0.5 rounded border border-dashed border-[#3a3a3a] text-[#606060] hover:border-[rgba(120,82,238,0.4)] hover:text-[#a882ff] transition-colors"
          >
            <Plus size={9} /> Add
          </button>
        )}
      </div>
    </Card>
  )
}

/* ── Active Goals ── */
function GoalsCard() {
  const { goals, setGoals } = useSchema()
  const [adding, setAdding] = useState(false)
  const [input, setInput] = useState("")

  const toggle = (id: number) =>
    setGoals(goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g)))

  const add = () => {
    if (!input.trim()) return
    setGoals([...goals, { id: Date.now(), text: input.trim(), done: false }])
    setInput("")
    setAdding(false)
  }

  const done = goals.filter((g) => g.done).length

  return (
    <Card icon={Target} title="Active Goals" count={`${done}/${goals.length}`} accentColor="#4e9e6e">
      <div className="space-y-1.5">
        {goals.map((g) => (
          <button
            key={g.id}
            onClick={() => toggle(g.id)}
            className="cursor-pointer w-full flex items-start gap-2 text-left group/goal"
          >
            <span
              className="mt-0.5 flex-shrink-0 size-3.5 rounded flex items-center justify-center border transition-all"
              style={
                g.done
                  ? { backgroundColor: "rgba(78,158,110,0.2)", borderColor: "rgba(78,158,110,0.4)", color: "#4e9e6e" }
                  : { borderColor: "#3a3a3a" }
              }
            >
              {g.done && <Check size={8} strokeWidth={3} />}
            </span>
            <span
              className={`text-xs leading-relaxed transition-colors ${
                g.done
                  ? "line-through text-[#606060]"
                  : "text-[#a0a0a0] group-hover/goal:text-[#dadada]"
              }`}
            >
              {g.text}
            </span>
          </button>
        ))}

        {adding ? (
          <div className="flex items-center gap-1.5 pt-1">
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") add()
                if (e.key === "Escape") { setAdding(false); setInput("") }
              }}
              placeholder="New goal…"
              className="cursor-text flex-1 text-xs px-2.5 py-1 rounded border border-[rgba(120,82,238,0.4)] bg-[#252525] text-[#dadada] placeholder:text-[#606060] outline-none"
            />
            <button onClick={add} className="cursor-pointer text-[#4e9e6e] hover:opacity-80 transition-opacity">
              <Check size={13} />
            </button>
            <button onClick={() => { setAdding(false); setInput("") }} className="cursor-pointer text-[#b05050] hover:opacity-80 transition-opacity">
              <X size={13} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="cursor-pointer flex items-center gap-1 text-[11px] text-[#606060] hover:text-[#a0a0a0] transition-colors pt-1"
          >
            <Plus size={10} /> Add goal
          </button>
        )}
      </div>
    </Card>
  )
}

/* ── Constraints & Rules ── */
function ConstraintsCard() {
  const { constraints, setConstraints } = useSchema()
  const [adding, setAdding] = useState(false)
  const [input, setInput] = useState("")

  const add = () => {
    if (!input.trim()) return
    setConstraints([...constraints, { id: Date.now(), text: input.trim(), severity: "medium" }])
    setInput("")
    setAdding(false)
  }

  return (
    <Card icon={Shield} title="Constraints & Rules" count={constraints.length} accentColor="#b05fa0">
      <div className="flex flex-wrap gap-1.5">
        {constraints.map((c) => {
          const s = SEV_STYLE[c.severity]
          return (
            <div
              key={c.id}
              className="group/chip flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded border"
              style={{ backgroundColor: s.bg, color: s.text, borderColor: s.border }}
            >
              <span className="size-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.text }} />
              <span className="leading-none">{c.text}</span>
              <button
                onClick={() => setConstraints(constraints.filter((x) => x.id !== c.id))}
                className="cursor-pointer opacity-0 group-hover/chip:opacity-60 hover:!opacity-100 transition-opacity ml-0.5"
              >
                <X size={9} />
              </button>
            </div>
          )
        })}

        {adding ? (
          <div className="flex items-center gap-1.5 w-full mt-1">
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") add()
                if (e.key === "Escape") { setAdding(false); setInput("") }
              }}
              placeholder="New rule…"
              className="cursor-text flex-1 text-xs px-2.5 py-1 rounded border border-[rgba(120,82,238,0.4)] bg-[#252525] text-[#dadada] placeholder:text-[#606060] outline-none"
            />
            <button onClick={add} className="cursor-pointer text-[#4e9e6e] hover:opacity-80 transition-opacity">
              <Check size={13} />
            </button>
            <button onClick={() => { setAdding(false); setInput("") }} className="cursor-pointer text-[#b05050] hover:opacity-80 transition-opacity">
              <X size={13} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="cursor-pointer flex items-center gap-1 text-[11px] px-2.5 py-1 rounded border border-dashed border-[#3a3a3a] text-[#606060] hover:border-[rgba(120,82,238,0.4)] hover:text-[#a882ff] transition-colors"
          >
            <Plus size={9} /> Add rule
          </button>
        )}
      </div>
    </Card>
  )
}

/* ── Directory Snapshot ── */
function DirectoryCard() {
  return (
    <Card icon={FolderTree} title="Directory Snapshot" count="src" accentColor="#c4a84f">
      <div className="font-mono overflow-auto max-h-52">
        {FILE_TREE.map((node) => (
          <TreeItem key={node.name} node={node} />
        ))}
      </div>
    </Card>
  )
}

/* ── Smart Context Tags (AI-inferred via Gemini) ── */
function SmartContextTags() {
  const { projectName, techStack, goals, constraints } = useSchema()
  const showToast = useToast()
  const [tags, setTags] = useState<string[]>([])
  const [quality, setQuality] = useState<number | null>(null)
  const [insight, setInsight] = useState<string>("")
  const [loading, setLoading] = useState(true)

  const analyze = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/analyze-context", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectName, techStack, goals, constraints }),
      })
      if (!res.ok) throw new Error("request failed")
      const data = await res.json()
      setTags(Array.isArray(data.tags) ? data.tags : [])
      setQuality(typeof data.quality === "number" ? data.quality : null)
      setInsight(typeof data.insight === "string" ? data.insight : "")
    } catch {
      showToast("Could not analyze context", "error")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    analyze()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#606060]">
            AI-inferred context tags
          </p>
          {quality !== null && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded text-[#a882ff] bg-[rgba(120,82,238,0.1)]">
              {quality}/100
            </span>
          )}
        </div>
        <button
          onClick={analyze}
          disabled={loading}
          className="cursor-pointer flex items-center gap-1 text-[10px] text-[#606060] hover:text-[#a0a0a0] transition-colors disabled:opacity-50"
        >
          <RefreshCw size={11} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>
      <div className="flex flex-wrap gap-2 min-h-[28px]">
        {loading ? (
          [0, 1, 2].map((i) => (
            <span key={i} className="h-[26px] w-24 rounded bg-[#252525] animate-pulse" />
          ))
        ) : tags.length === 0 ? (
          <span className="text-[11px] text-[#606060]">No tags inferred yet.</span>
        ) : (
          tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded border"
              style={{
                color: "#a882ff",
                backgroundColor: "rgba(120,82,238,0.1)",
                borderColor: "rgba(120,82,238,0.25)",
              }}
            >
              <span className="size-1.5 rounded-full bg-[#7852ee] flex-shrink-0" />
              {tag}
            </span>
          ))
        )}
      </div>
      {insight && !loading && (
        <p className="text-[11px] text-[#606060] mt-3 leading-relaxed">{insight}</p>
      )}
    </div>
  )
}

/* ── Export ── */
export function SchemaGrid() {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-[#ffffff]">Project Schema</h2>
        <span className="text-[10px] text-[#606060]">Auto-saved to localStorage</span>
      </div>
      <SmartContextTags />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TechStackCard />
        <GoalsCard />
        <ConstraintsCard />
        <DirectoryCard />
      </div>
    </section>
  )
}
