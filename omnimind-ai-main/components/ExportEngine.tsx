"use client"

import { useState } from "react"
import { Copy, Check, Download, Terminal, MessageSquare, Zap, Sparkles, Wind, Wand2 } from "lucide-react"
import { useSchema } from "@/lib/schema-context"
import { useToast } from "@/lib/toast-context"
import { generateExportContent } from "@/lib/export-utils"
import { markExported } from "@/lib/export-tracker"

type ToolDef = {
  id: string
  name: string
  label: string
  subtitle: string
  icon: React.ElementType
  iconColor: string
  downloadName?: string
}

const TOOL_DEFS: ToolDef[] = [
  {
    id: "claude",
    name: "Claude Code",
    label: "Copy for Claude Code",
    subtitle: "CLAUDE.md block",
    icon: Terminal,
    iconColor: "#f97316",
    downloadName: "CLAUDE.md",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    label: "Copy for Antigravity",
    subtitle: ".antigravityrules format",
    icon: Wind,
    iconColor: "#5a8fcc",
    downloadName: ".antigravityrules",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    label: "Copy for ChatGPT",
    subtitle: "System prompt",
    icon: MessageSquare,
    iconColor: "#4e9e6e",
  },
  {
    id: "grok",
    name: "Grok",
    label: "Copy for Grok",
    subtitle: "Context block",
    icon: Zap,
    iconColor: "#a882ff",
  },
  {
    id: "gemini",
    name: "Gemini",
    label: "Copy for Gemini",
    subtitle: "Gemini context",
    icon: Sparkles,
    iconColor: "#4dd9cf",
  },
]

function generateContent(toolId: string, schema: ReturnType<typeof useSchema>): string {
  return generateExportContent(toolId, schema)
}

function downloadFile(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function ExportCard({ tool, active }: { tool: ToolDef; active: boolean }) {
  const schema = useSchema()
  const showToast = useToast()
  const [copied, setCopied] = useState(false)
  const [enhanced, setEnhanced] = useState<string | null>(null)
  const [enhancing, setEnhancing] = useState(false)

  if (!active) return null

  const generated = generateContent(tool.id, schema)
  const content = enhanced ?? generated
  const preview = content.split("\n").slice(0, 5).join("\n")

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      markExported(tool.id)
      setCopied(true)
      showToast(`Copied ${tool.subtitle} to clipboard`)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast("Copy failed — check clipboard permissions", "error")
    }
  }

  const handleEnhance = async () => {
    setEnhancing(true)
    try {
      const res = await fetch("/api/enhance-export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schema, toolName: tool.name }),
      })
      if (!res.ok) throw new Error("request failed")
      const data = await res.json()
      if (!data.content) throw new Error("empty response")
      setEnhanced(data.content)
      showToast(`Enhanced ${tool.name} export with Gemini`)
    } catch {
      showToast("AI enhance failed — try again", "error")
    } finally {
      setEnhancing(false)
    }
  }

  const handleDownload = () => {
    if (!tool.downloadName) return
    downloadFile(content, tool.downloadName)
    markExported(tool.id)
    showToast(`Downloaded ${tool.downloadName}`)
  }

  return (
    <div className="flex flex-col rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4 hover:border-[#3a3a3a] transition-colors">
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div
          className="size-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${tool.iconColor}18`, border: `1px solid ${tool.iconColor}28` }}
        >
          <tool.icon size={15} style={{ color: tool.iconColor }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#ffffff] leading-tight">{tool.label}</p>
          <p className="text-[10px] text-[#606060] mt-0.5">{tool.subtitle}</p>
        </div>
        <span
          className="text-[10px] font-mono px-2 py-0.5 rounded border flex-shrink-0"
          style={{
            color: tool.iconColor,
            borderColor: `${tool.iconColor}30`,
            backgroundColor: `${tool.iconColor}10`,
          }}
        >
          {tool.subtitle.split(" ").pop()}
        </span>
      </div>

      {/* Preview */}
      <div
        className="relative rounded-lg overflow-hidden mb-3"
        style={{ backgroundColor: "#0d0d0d", border: "1px solid #2e2e2e" }}
      >
        <pre className="p-3 text-[10px] font-mono text-[#606060] leading-relaxed overflow-hidden max-h-20 whitespace-pre-wrap">
          {preview}
        </pre>
        <div
          className="absolute bottom-0 inset-x-0 h-6 pointer-events-none"
          style={{ background: "linear-gradient(to top, #0d0d0d, transparent)" }}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-auto">
        <button
          onClick={handleCopy}
          className="cursor-pointer flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border text-xs font-medium transition-all active:scale-95"
          style={
            copied
              ? { borderColor: "rgba(78,158,110,0.4)", backgroundColor: "rgba(78,158,110,0.1)", color: "#4e9e6e" }
              : { borderColor: `${tool.iconColor}30`, backgroundColor: `${tool.iconColor}10`, color: tool.iconColor }
          }
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>

        <button
          onClick={handleEnhance}
          disabled={enhancing}
          className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(120,82,238,0.3)] bg-[rgba(120,82,238,0.08)] text-xs font-medium text-[#a882ff] hover:bg-[rgba(120,82,238,0.15)] transition-colors active:scale-95 disabled:opacity-60"
        >
          <Wand2 size={12} className={enhancing ? "animate-pulse" : ""} />
          {enhancing ? "Enhancing…" : enhanced ? "Re-enhance" : "AI Enhance"}
        </button>

        {tool.downloadName && (
          <button
            onClick={handleDownload}
            className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#2e2e2e] text-xs font-medium text-[#a0a0a0] hover:border-[#3a3a3a] hover:text-[#dadada] transition-colors active:scale-95"
          >
            <Download size={12} />
            {tool.downloadName}
          </button>
        )}
      </div>
    </div>
  )
}

export function ExportEngine({ activeTools }: { activeTools: Set<string> }) {
  const visibleTools = TOOL_DEFS.filter((t) => activeTools.has(t.id))

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-[#ffffff]">Export Engine</h2>
          <p className="text-[11px] text-[#606060] mt-0.5">
            Exports are generated live from your current schema — copy or download
          </p>
        </div>
        <span className="text-[11px] font-mono text-[#606060]">
          {visibleTools.length} format{visibleTools.length !== 1 ? "s" : ""}
        </span>
      </div>

      {visibleTools.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 rounded-lg border border-dashed border-[#2e2e2e]">
          <p className="text-sm text-[#606060] font-medium">No tools selected</p>
          <p className="text-xs text-[#606060] mt-1">Enable at least one AI tool above to see export options.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {TOOL_DEFS.map((tool) => (
            <ExportCard key={tool.id} tool={tool} active={activeTools.has(tool.id)} />
          ))}
        </div>
      )}
    </section>
  )
}
