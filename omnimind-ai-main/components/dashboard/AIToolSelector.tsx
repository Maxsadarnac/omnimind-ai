"use client"

import { Terminal, Cpu, MessageSquare, Zap, Check } from "lucide-react"

type Tool = {
  id: string
  name: string
  vendor: string
  icon: React.ElementType
  color: string
  description: string
  status: "stable" | "beta" | "new"
}

const TOOLS: Tool[] = [
  {
    id: "claude",
    name: "Claude Code",
    vendor: "Anthropic",
    icon: Terminal,
    color: "#f97316",
    description: "Agentic AI coding tool that works in your terminal",
    status: "stable",
  },
  {
    id: "cursor",
    name: "Cursor",
    vendor: "Anysphere",
    icon: Cpu,
    color: "#4dd9e0",
    description: "AI-first code editor built on VS Code",
    status: "stable",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    vendor: "OpenAI",
    icon: MessageSquare,
    color: "#34d399",
    description: "Conversational AI for code generation & review",
    status: "stable",
  },
  {
    id: "grok",
    name: "Grok",
    vendor: "xAI",
    icon: Zap,
    color: "#a882ff",
    description: "Real-time AI with deep reasoning capabilities",
    status: "new",
  },
]

const STATUS_STYLES = {
  stable: { text: "#34d399", bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.25)" },
  beta:   { text: "#fbbf24", bg: "rgba(251,191,36,0.12)",  border: "rgba(251,191,36,0.25)" },
  new:    { text: "#a882ff", bg: "rgba(168,130,255,0.12)", border: "rgba(168,130,255,0.25)" },
}

export function AIToolSelector({
  activeTools,
  onToggle,
}: {
  activeTools: Set<string>
  onToggle: (id: string) => void
}) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-[#eeedf8]">AI Tool Selector</h2>
          <p className="text-[11px] text-[#4e4c6a] mt-0.5">
            Toggle the tools you actively use — only selected tools appear in exports
          </p>
        </div>
        <span className="text-[11px] font-mono text-[#4e4c6a]">
          {activeTools.size}/{TOOLS.length} active
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {TOOLS.map((tool) => {
          const active = activeTools.has(tool.id)
          const s = STATUS_STYLES[tool.status]

          return (
            <button
              key={tool.id}
              onClick={() => onToggle(tool.id)}
              className="relative group flex flex-col items-start p-3.5 rounded-xl border text-left transition-all duration-200 active:scale-[0.98]"
              style={{
                borderColor: active ? `${tool.color}40` : "rgba(255,255,255,0.07)",
                background: active ? `${tool.color}0d` : "#13131a",
                boxShadow: active ? `0 0 0 1px ${tool.color}30` : "none",
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at center, ${tool.color}08 0%, transparent 70%)` }}
              />

              {/* Check indicator */}
              <div
                className="absolute top-2.5 right-2.5 size-4 rounded-full border flex items-center justify-center transition-all duration-150"
                style={{
                  borderColor: active ? tool.color : "rgba(255,255,255,0.1)",
                  background: active ? tool.color : "transparent",
                }}
              >
                {active && <Check size={9} strokeWidth={3} className="text-white" />}
              </div>

              {/* Icon */}
              <div
                className="size-9 rounded-xl flex items-center justify-center mb-3 transition-all duration-200"
                style={{
                  background: active ? `${tool.color}25` : `${tool.color}12`,
                  border: `1px solid ${active ? `${tool.color}40` : `${tool.color}20`}`,
                }}
              >
                <tool.icon size={17} style={{ color: tool.color }} />
              </div>

              {/* Text */}
              <div className="relative z-10 w-full pr-4">
                <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                  <span className="text-xs font-semibold text-[#eeedf8]">{tool.name}</span>
                </div>
                <p className="text-[10px] text-[#4e4c6a] mb-2 leading-relaxed">{tool.vendor}</p>
                <p className="text-[10px] text-[#8a88a8] leading-relaxed line-clamp-2">{tool.description}</p>
              </div>

              {/* Status badge */}
              <div
                className="relative z-10 mt-2.5 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                style={{ color: s.text, background: s.bg, border: `1px solid ${s.border}` }}
              >
                {tool.status}
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
