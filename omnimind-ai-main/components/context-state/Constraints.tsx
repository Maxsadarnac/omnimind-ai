// Constraint chip editor with severity color coding
"use client"

import { useState } from "react"
import { Plus, Check, X } from "lucide-react"
import type { Constraint } from "@/lib/types"

const SEV_STYLE = {
  high:   { text: "#b05050", bg: "rgba(176,80,80,0.12)",   border: "rgba(176,80,80,0.3)" },
  medium: { text: "#c47f3a", bg: "rgba(196,127,58,0.12)",  border: "rgba(196,127,58,0.3)" },
  low:    { text: "#5a8fcc", bg: "rgba(90,143,204,0.12)",   border: "rgba(90,143,204,0.3)" },
}

interface ConstraintsProps {
  constraints: Constraint[]
  onAdd: (text: string) => void
  onRemove: (id: number) => void
}

export function Constraints({ constraints, onAdd, onRemove }: ConstraintsProps) {
  const [adding, setAdding] = useState(false)
  const [input,  setInput]  = useState("")

  const commit = () => {
    if (!input.trim()) return
    onAdd(input.trim())
    setInput("")
    setAdding(false)
  }

  return (
    <div className="relative rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4 flex flex-col hover:border-[#3a3a3a] transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="size-6 rounded-md flex items-center justify-center" style={{ backgroundColor: "#b05fa018", border: "1px solid #b05fa028" }}>
            <span className="text-[10px]" style={{ color: "#b05fa0" }}>⚠</span>
          </div>
          <span className="text-sm font-semibold text-[#ffffff]">Constraints & Rules</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded" style={{ color: "#b05fa0", backgroundColor: "#b05fa015" }}>{constraints.length}</span>
      </div>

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
                onClick={() => onRemove(c.id)}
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
              onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setAdding(false); setInput("") } }}
              placeholder="New rule…"
              className="cursor-text flex-1 text-xs px-2.5 py-1 rounded border border-[rgba(120,82,238,0.4)] bg-[#252525] text-[#dadada] placeholder:text-[#606060] outline-none"
            />
            <button onClick={commit} className="cursor-pointer text-[#4e9e6e] hover:opacity-80 transition-opacity"><Check size={13} /></button>
            <button onClick={() => { setAdding(false); setInput("") }} className="cursor-pointer text-[#b05050] hover:opacity-80 transition-opacity"><X size={13} /></button>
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
    </div>
  )
}
