"use client"

import { useState } from "react"
import { Terminal, Zap, MessageSquare, Sparkles, Wind, Plus, Check, X } from "lucide-react"

type Tool = {
  id: string
  name: string
  vendor: string
  icon: React.ElementType
  iconColor: string
  description: string
}

const BUILT_IN_TOOLS: Tool[] = [
  {
    id: "claude",
    name: "Claude Code",
    vendor: "Anthropic",
    icon: Terminal,
    iconColor: "#f97316",
    description: "Agentic AI coding tool in your terminal",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    vendor: "Antigravity Inc.",
    icon: Wind,
    iconColor: "#5a8fcc",
    description: "AI-native code editor with deep context",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    vendor: "OpenAI",
    icon: MessageSquare,
    iconColor: "#4e9e6e",
    description: "Conversational AI for code generation",
  },
  {
    id: "grok",
    name: "Grok",
    vendor: "xAI",
    icon: Zap,
    iconColor: "#a882ff",
    description: "Real-time AI with deep reasoning",
  },
  {
    id: "gemini",
    name: "Gemini",
    vendor: "Google",
    icon: Sparkles,
    iconColor: "#4dd9cf",
    description: "Multimodal AI with code understanding",
  },
]

export function ToolSelector({
  activeTools,
  onToggle,
}: {
  activeTools: Set<string>
  onToggle: (id: string) => void
}) {
  const [tools, setTools] = useState<Tool[]>(BUILT_IN_TOOLS)
  const [addingCustom, setAddingCustom] = useState(false)
  const [customName, setCustomName] = useState("")

  const addCustomTool = () => {
    if (!customName.trim()) return
    const id = `custom-${Date.now()}`
    const newTool: Tool = {
      id,
      name: customName.trim(),
      vendor: "Custom",
      icon: Terminal,
      iconColor: "#a0a0a0",
      description: "Custom AI tool",
    }
    setTools((prev) => [...prev, newTool])
    setCustomName("")
    setAddingCustom(false)
    onToggle(id)
  }

  const cancelCustom = () => {
    setAddingCustom(false)
    setCustomName("")
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-[#ffffff]">AI Tools</h2>
          <p className="text-[11px] text-[#606060] mt-0.5">
            Toggle which tools you use — only active tools appear in exports
          </p>
        </div>
        <span className="text-[11px] font-mono text-[#606060]">
          {activeTools.size}/{tools.length} active
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {tools.map((tool) => {
          const active = activeTools.has(tool.id)
          return (
            <button
              key={tool.id}
              onClick={() => onToggle(tool.id)}
              className="cursor-pointer relative flex flex-col items-start p-3.5 rounded-lg border text-left transition-all active:scale-[0.98]"
              style={{
                borderColor: active ? `${tool.iconColor}50` : "#2e2e2e",
                backgroundColor: "#1e1e1e",
                opacity: active ? 1 : 0.45,
                filter: active ? "none" : "grayscale(0.7)",
              }}
            >
              {/* Toggle indicator */}
              <div
                className="absolute top-2.5 right-2.5 size-4 rounded-full border flex items-center justify-center transition-all"
                style={{
                  borderColor: active ? tool.iconColor : "#3a3a3a",
                  backgroundColor: active ? tool.iconColor : "transparent",
                }}
              >
                {active && <Check size={9} strokeWidth={3} className="text-white" />}
              </div>

              {/* Icon */}
              <div
                className="size-8 rounded-lg flex items-center justify-center mb-2.5"
                style={{
                  backgroundColor: `${tool.iconColor}18`,
                  border: `1px solid ${tool.iconColor}30`,
                }}
              >
                <tool.icon size={15} style={{ color: tool.iconColor }} />
              </div>

              <p className="text-xs font-semibold text-[#ffffff] leading-tight">{tool.name}</p>
              <p className="text-[10px] text-[#606060] mt-0.5">{tool.vendor}</p>
              <p className="text-[10px] text-[#a0a0a0] mt-1.5 leading-relaxed line-clamp-2">
                {tool.description}
              </p>
            </button>
          )
        })}

        {/* Add Custom Tool */}
        {addingCustom ? (
          <div className="flex flex-col items-start p-3.5 rounded-lg border border-[rgba(120,82,238,0.4)] bg-[rgba(120,82,238,0.08)]">
            <p className="text-[10px] text-[#a882ff] font-semibold mb-2">Tool name</p>
            <input
              autoFocus
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addCustomTool()
                if (e.key === "Escape") cancelCustom()
              }}
              placeholder="e.g. Copilot"
              className="w-full text-xs px-2 py-1.5 rounded-md border border-[#3a3a3a] bg-[#252525] text-[#dadada] placeholder:text-[#606060] outline-none focus:border-[rgba(120,82,238,0.4)] mb-3 cursor-text"
            />
            <div className="flex gap-1.5 w-full">
              <button
                onClick={addCustomTool}
                className="cursor-pointer flex-1 flex items-center justify-center gap-1 py-1.5 rounded text-[10px] font-semibold bg-[rgba(120,82,238,0.2)] text-[#a882ff] hover:bg-[rgba(120,82,238,0.35)] transition-colors"
              >
                <Check size={10} /> Add
              </button>
              <button
                onClick={cancelCustom}
                className="cursor-pointer p-1.5 rounded text-[#606060] hover:text-[#a0a0a0] hover:bg-[#252525] transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setAddingCustom(true)}
            className="cursor-pointer flex flex-col items-center justify-center gap-2 p-3.5 rounded-lg border border-dashed border-[#2e2e2e] text-[#606060] hover:border-[rgba(120,82,238,0.4)] hover:text-[#a882ff] hover:bg-[rgba(120,82,238,0.05)] transition-colors"
          >
            <div className="size-8 rounded-lg border border-dashed border-[#3a3a3a] flex items-center justify-center">
              <Plus size={14} />
            </div>
            <span className="text-[10px] font-medium text-center leading-tight">
              Add Custom<br />Tool
            </span>
          </button>
        )}
      </div>
    </section>
  )
}
