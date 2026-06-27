"use client"

import { useState } from "react"
import { Layers, Target, ShieldAlert, FolderTree, Plus, Pencil, X, Check, ChevronRight } from "lucide-react"

/* ─── Tech Stack Card ─── */
const STACK_TAGS = [
  { label: "Next.js 15", color: "#eeedf8" },
  { label: "TypeScript", color: "#4dd9e0" },
  { label: "PostgreSQL", color: "#a882ff" },
  { label: "Drizzle ORM", color: "#fbbf24" },
  { label: "Redis", color: "#f87171" },
  { label: "Tailwind CSS", color: "#34d399" },
  { label: "tRPC", color: "#7852ee" },
  { label: "Zod", color: "#4dd9e0" },
  { label: "Vercel", color: "#eeedf8" },
]

function TechStackCard() {
  const [tags, setTags] = useState(STACK_TAGS)
  const [adding, setAdding] = useState(false)
  const [input, setInput] = useState("")

  const addTag = () => {
    if (input.trim()) {
      setTags([...tags, { label: input.trim(), color: "#a882ff" }])
      setInput("")
      setAdding(false)
    }
  }

  return (
    <CardShell icon={Layers} title="Tech Stack" accent="#7852ee" count={tags.length}>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {tags.map((t) => (
          <span
            key={t.label}
            className="flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border"
            style={{
              color: t.color,
              borderColor: `${t.color}30`,
              background: `${t.color}12`,
            }}
          >
            {t.label}
            <button
              onClick={() => setTags(tags.filter((x) => x.label !== t.label))}
              className="opacity-0 group-hover/card:opacity-60 hover:opacity-100 transition-opacity"
            >
              <X size={9} />
            </button>
          </span>
        ))}
        {adding ? (
          <div className="flex items-center gap-1">
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTag()}
              placeholder="React, Go…"
              className="text-[11px] w-24 px-2 py-0.5 rounded-full border border-[rgba(120,82,238,0.4)] bg-[rgba(120,82,238,0.1)] text-[#eeedf8] outline-none placeholder:text-[#4e4c6a]"
            />
            <button onClick={addTag} className="text-[#34d399]"><Check size={12} /></button>
            <button onClick={() => setAdding(false)} className="text-[#f87171]"><X size={12} /></button>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="text-[11px] flex items-center gap-0.5 px-2 py-0.5 rounded-full border border-dashed border-[rgba(255,255,255,0.12)] text-[#4e4c6a] hover:text-[#8a88a8] hover:border-[rgba(255,255,255,0.2)] transition-colors"
          >
            <Plus size={9} /> Add
          </button>
        )}
      </div>
    </CardShell>
  )
}

/* ─── Active Goals Card ─── */
const INITIAL_GOALS = [
  { id: 1, text: "Implement streaming chat endpoint", done: true },
  { id: 2, text: "Add vector search for context retrieval", done: true },
  { id: 3, text: "Migrate auth to Better Auth", done: false },
  { id: 4, text: "Write OpenAPI spec for v2 routes", done: false },
  { id: 5, text: "Set up CI/CD pipeline on Vercel", done: false },
]

function ActiveGoalsCard() {
  const [goals, setGoals] = useState(INITIAL_GOALS)
  const [adding, setAdding] = useState(false)
  const [input, setInput] = useState("")

  const toggle = (id: number) =>
    setGoals(goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g)))

  const addGoal = () => {
    if (input.trim()) {
      setGoals([...goals, { id: Date.now(), text: input.trim(), done: false }])
      setInput("")
      setAdding(false)
    }
  }

  const done = goals.filter((g) => g.done).length

  return (
    <CardShell icon={Target} title="Active Goals" accent="#34d399" count={`${done}/${goals.length}`}>
      <div className="mt-3 space-y-1.5">
        {goals.map((g) => (
          <button
            key={g.id}
            onClick={() => toggle(g.id)}
            className="w-full flex items-start gap-2.5 text-left group/item"
          >
            <span
              className={`mt-0.5 flex-shrink-0 size-4 rounded flex items-center justify-center border transition-all ${
                g.done
                  ? "bg-[rgba(52,211,153,0.2)] border-[rgba(52,211,153,0.4)] text-[#34d399]"
                  : "border-[rgba(255,255,255,0.12)] group-hover/item:border-[rgba(52,211,153,0.3)]"
              }`}
            >
              {g.done && <Check size={9} strokeWidth={3} />}
            </span>
            <span
              className={`text-xs leading-relaxed transition-colors ${
                g.done ? "line-through text-[#4e4c6a]" : "text-[#8a88a8] group-hover/item:text-[#eeedf8]"
              }`}
            >
              {g.text}
            </span>
          </button>
        ))}

        {adding ? (
          <div className="flex items-center gap-1 pt-1">
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addGoal()}
              placeholder="New goal…"
              className="flex-1 text-xs px-2.5 py-1 rounded-md border border-[rgba(120,82,238,0.4)] bg-[rgba(120,82,238,0.1)] text-[#eeedf8] outline-none placeholder:text-[#4e4c6a]"
            />
            <button onClick={addGoal} className="text-[#34d399]"><Check size={13} /></button>
            <button onClick={() => setAdding(false)} className="text-[#f87171]"><X size={13} /></button>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="flex items-center gap-1.5 text-xs text-[#4e4c6a] hover:text-[#8a88a8] pt-1 transition-colors"
          >
            <Plus size={11} /> Add goal
          </button>
        )}
      </div>
    </CardShell>
  )
}

/* ─── Constraints Card ─── */
const INITIAL_CONSTRAINTS = [
  { id: 1, text: "No direct DB mutations in route handlers", severity: "high" },
  { id: 2, text: "All API responses must include request ID", severity: "medium" },
  { id: 3, text: "Use Zod for all input validation", severity: "high" },
  { id: 4, text: "Max bundle size: 200kB per route", severity: "low" },
  { id: 5, text: "Prefer server components over client", severity: "medium" },
]

const SEV_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  high:   { bg: "rgba(248,113,113,0.12)", text: "#f87171", border: "rgba(248,113,113,0.3)" },
  medium: { bg: "rgba(251,191,36,0.12)",  text: "#fbbf24", border: "rgba(251,191,36,0.3)" },
  low:    { bg: "rgba(77,217,224,0.12)",  text: "#4dd9e0", border: "rgba(77,217,224,0.3)" },
}

function ConstraintsCard() {
  const [constraints, setConstraints] = useState(INITIAL_CONSTRAINTS)

  return (
    <CardShell icon={ShieldAlert} title="Constraints" accent="#f87171" count={constraints.length}>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {constraints.map((c) => {
          const s = SEV_STYLES[c.severity]
          return (
            <div
              key={c.id}
              className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full border"
              style={{ background: s.bg, color: s.text, borderColor: s.border }}
            >
              <span
                className="size-1.5 rounded-full flex-shrink-0"
                style={{ background: s.text }}
              />
              <span className="leading-none">{c.text}</span>
              <button
                onClick={() => setConstraints(constraints.filter((x) => x.id !== c.id))}
                className="ml-0.5 opacity-0 group-hover/card:opacity-60 hover:opacity-100 transition-opacity"
              >
                <X size={9} />
              </button>
            </div>
          )
        })}
        <button className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full border border-dashed border-[rgba(255,255,255,0.12)] text-[#4e4c6a] hover:text-[#8a88a8] hover:border-[rgba(255,255,255,0.2)] transition-colors">
          <Plus size={9} /> Add constraint
        </button>
      </div>
    </CardShell>
  )
}

/* ─── Directory Tree Card ─── */
type TreeNode = { name: string; type: "dir" | "file"; children?: TreeNode[]; ext?: string }

const TREE: TreeNode[] = [
  {
    name: "app", type: "dir", children: [
      { name: "api", type: "dir", children: [
        { name: "chat", type: "dir", children: [{ name: "route.ts", type: "file", ext: "ts" }] },
        { name: "context", type: "dir", children: [{ name: "route.ts", type: "file", ext: "ts" }] },
      ]},
      { name: "layout.tsx", type: "file", ext: "tsx" },
      { name: "page.tsx", type: "file", ext: "tsx" },
    ]
  },
  {
    name: "components", type: "dir", children: [
      { name: "dashboard", type: "dir", children: [
        { name: "Sidebar.tsx", type: "file", ext: "tsx" },
        { name: "SchemaCards.tsx", type: "file", ext: "tsx" },
      ]},
      { name: "ui", type: "dir", children: [
        { name: "button.tsx", type: "file", ext: "tsx" },
      ]},
    ]
  },
  { name: "lib", type: "dir", children: [
    { name: "db.ts", type: "file", ext: "ts" },
    { name: "utils.ts", type: "file", ext: "ts" },
  ]},
]

const EXT_COLORS: Record<string, string> = {
  ts: "#4dd9e0", tsx: "#a882ff", js: "#fbbf24", json: "#34d399", md: "#8a88a8",
}

function TreeItem({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  const [expanded, setExpanded] = useState(depth < 1)
  const color = node.ext ? EXT_COLORS[node.ext] ?? "#8a88a8" : "#fbbf24"

  return (
    <div>
      <button
        className="w-full flex items-center gap-1.5 py-[3px] px-1 rounded hover:bg-[rgba(255,255,255,0.03)] transition-colors text-left group/tree"
        style={{ paddingLeft: `${depth * 12 + 4}px` }}
        onClick={() => node.type === "dir" && setExpanded(!expanded)}
      >
        {node.type === "dir" ? (
          <ChevronRight
            size={11}
            className={`text-[#4e4c6a] transition-transform duration-150 ${expanded ? "rotate-90" : ""}`}
          />
        ) : (
          <span className="size-[11px]" />
        )}
        {node.type === "dir" ? (
          <span className="text-[11px] text-[#fbbf24]">📁</span>
        ) : (
          <span
            className="text-[10px] font-bold font-mono px-1 py-px rounded"
            style={{ color, background: `${color}18` }}
          >
            {node.ext?.toUpperCase()}
          </span>
        )}
        <span
          className={`text-[11px] truncate ${node.type === "dir" ? "text-[#eeedf8] font-medium" : "text-[#8a88a8] group-hover/tree:text-[#eeedf8]"}`}
        >
          {node.name}
        </span>
      </button>
      {node.type === "dir" && expanded && node.children?.map((child) => (
        <TreeItem key={child.name} node={child} depth={depth + 1} />
      ))}
    </div>
  )
}

function DirectoryCard() {
  return (
    <CardShell icon={FolderTree} title="Directory" accent="#fbbf24" count="src">
      <div className="mt-3 font-mono overflow-auto max-h-48">
        {TREE.map((node) => <TreeItem key={node.name} node={node} />)}
      </div>
    </CardShell>
  )
}

/* ─── Shared Card Shell ─── */
function CardShell({
  icon: Icon,
  title,
  accent,
  count,
  children,
}: {
  icon: React.ElementType
  title: string
  accent: string
  count: string | number
  children: React.ReactNode
}) {
  return (
    <div className="group/card relative rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#13131a] p-4 flex flex-col hover:border-[rgba(255,255,255,0.12)] transition-all duration-200 hover:shadow-lg">
      {/* Subtle glow on hover */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top left, ${accent}08 0%, transparent 60%)` }}
      />
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div
            className="size-7 rounded-lg flex items-center justify-center"
            style={{ background: `${accent}18`, border: `1px solid ${accent}28` }}
          >
            <Icon size={13} style={{ color: accent }} />
          </div>
          <span className="text-sm font-semibold text-[#eeedf8]">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-[10px] font-mono px-2 py-0.5 rounded-full"
            style={{ background: `${accent}15`, color: accent }}
          >
            {count}
          </span>
          <button className="opacity-0 group-hover/card:opacity-60 hover:opacity-100 p-1 rounded-md hover:bg-[rgba(255,255,255,0.05)] text-[#4e4c6a] hover:text-[#eeedf8] transition-all">
            <Pencil size={11} />
          </button>
        </div>
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

/* ─── Export ─── */
export function SchemaCards() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <TechStackCard />
      <ActiveGoalsCard />
      <ConstraintsCard />
      <DirectoryCard />
    </div>
  )
}
