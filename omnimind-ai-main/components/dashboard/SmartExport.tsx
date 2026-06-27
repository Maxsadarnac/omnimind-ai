"use client"

import { useState } from "react"
import { Copy, Check, Zap, Terminal, MessageSquare, Cpu, Sparkles, ExternalLink } from "lucide-react"

type AITool = {
  id: string
  name: string
  description: string
  icon: React.ElementType
  color: string
  format: string
  badge?: string
}

const AI_TOOLS: AITool[] = [
  {
    id: "claude",
    name: "Claude Code",
    description: "Anthropic's agentic coding tool",
    icon: Terminal,
    color: "#f97316",
    format: "CLAUDE.md",
    badge: "Recommended",
  },
  {
    id: "cursor",
    name: "Cursor",
    description: "AI-native code editor",
    icon: Cpu,
    color: "#4dd9e0",
    format: ".cursorrules",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "OpenAI's conversational AI",
    icon: MessageSquare,
    color: "#34d399",
    format: "System Prompt",
  },
  {
    id: "grok",
    name: "Grok",
    description: "xAI's reasoning model",
    icon: Zap,
    color: "#a882ff",
    format: "Context Block",
  },
]

function generateContext(toolId: string, projectName = "omni-api-gateway"): string {
  const base = `# Project: ${projectName}

## Tech Stack
Next.js 15 · TypeScript · PostgreSQL · Drizzle ORM · Redis · Tailwind CSS · tRPC · Zod

## Active Goals
- [x] Implement streaming chat endpoint
- [x] Add vector search for context retrieval
- [ ] Migrate auth to Better Auth
- [ ] Write OpenAPI spec for v2 routes
- [ ] Set up CI/CD pipeline on Vercel

## Constraints
- No direct DB mutations in route handlers
- All API responses must include request ID
- Use Zod for all input validation
- Max bundle size: 200kB per route
- Prefer server components over client

## Directory
app/api/chat/route.ts · app/api/context/route.ts
components/dashboard/ · lib/db.ts · lib/utils.ts`

  if (toolId === "cursor") {
    return `# .cursorrules\n\n${base}\n\n## Cursor Instructions\nFollow these constraints strictly. Prefer TypeScript with strict mode. Always use server actions or tRPC for data mutations.`
  }
  if (toolId === "chatgpt") {
    return `You are an expert developer working on the ${projectName} project.\n\n${base}\n\nRespond with code that adheres to the constraints above. Be concise and idiomatic.`
  }
  if (toolId === "grok") {
    return `<context>\n${base}\n</context>\n\nAnalyze this project context before answering any code questions.`
  }
  return `<!-- CLAUDE.md -->\n${base}\n\n## Instructions for Claude\nRead this file at the start of every session. Adhere to all constraints. Ask clarifying questions before making large changes.`
}

function ExportButton({ tool, active }: { tool: AITool; active: boolean }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const ctx = generateContext(tool.id)
    await navigator.clipboard.writeText(ctx)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!active) return null

  return (
    <div
      className="relative group flex flex-col rounded-xl border p-4 transition-all duration-200 hover:shadow-lg cursor-default"
      style={{
        borderColor: `${tool.color}22`,
        background: `${tool.color}08`,
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top left, ${tool.color}10 0%, transparent 60%)` }}
      />

      <div className="flex items-start justify-between gap-2 relative z-10">
        <div className="flex items-center gap-2.5">
          <div
            className="size-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: `${tool.color}18`, border: `1px solid ${tool.color}30` }}
          >
            <tool.icon size={15} style={{ color: tool.color }} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-[#eeedf8]">{tool.name}</span>
              {tool.badge && (
                <span className="text-[9px] font-bold px-1.5 py-px rounded-full bg-gradient-to-r from-[#7852ee] to-[#a882ff] text-white uppercase tracking-wide">
                  {tool.badge}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#4e4c6a] leading-none mt-0.5">{tool.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className="hidden sm:block text-[10px] font-mono px-2 py-0.5 rounded border"
            style={{ color: tool.color, borderColor: `${tool.color}30`, background: `${tool.color}12` }}
          >
            {tool.format}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-150 active:scale-95"
            style={{
              background: copied ? "rgba(52,211,153,0.15)" : `${tool.color}18`,
              color: copied ? "#34d399" : tool.color,
              border: `1px solid ${copied ? "rgba(52,211,153,0.3)" : `${tool.color}30`}`,
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* Preview snippet */}
      <div
        className="relative z-10 mt-3 rounded-lg p-2.5 font-mono text-[10px] leading-relaxed overflow-hidden max-h-16"
        style={{ background: "rgba(0,0,0,0.3)", border: `1px solid ${tool.color}14` }}
      >
        <pre className="text-[#4e4c6a] whitespace-pre-wrap line-clamp-3">
          {generateContext(tool.id).split("\n").slice(0, 4).join("\n")}
        </pre>
        <div className="absolute bottom-0 inset-x-0 h-5 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
    </div>
  )
}

export function SmartExport({ activeTools }: { activeTools: Set<string> }) {
  const visibleTools = AI_TOOLS.filter((t) => activeTools.has(t.id))

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="size-7 rounded-lg bg-gradient-to-br from-[#7852ee] to-[#a882ff] flex items-center justify-center">
            <Sparkles size={13} className="text-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#eeedf8]">Smart Export Engine</h2>
            <p className="text-[11px] text-[#4e4c6a]">Copy context formatted for each connected tool</p>
          </div>
        </div>
        <button className="flex items-center gap-1.5 text-[11px] text-[#8a88a8] hover:text-[#eeedf8] transition-colors px-2.5 py-1.5 rounded-lg hover:bg-[rgba(255,255,255,0.05)]">
          <ExternalLink size={11} /> Docs
        </button>
      </div>

      {visibleTools.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 rounded-xl border border-dashed border-[rgba(255,255,255,0.07)] text-center">
          <Sparkles size={22} className="text-[#4e4c6a] mb-2" />
          <p className="text-sm text-[#4e4c6a] font-medium">No tools selected</p>
          <p className="text-xs text-[#4e4c6a] mt-1">Select at least one AI tool below to see export options.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {AI_TOOLS.map((tool) => (
            <ExportButton key={tool.id} tool={tool} active={activeTools.has(tool.id)} />
          ))}
        </div>
      )}
    </section>
  )
}
