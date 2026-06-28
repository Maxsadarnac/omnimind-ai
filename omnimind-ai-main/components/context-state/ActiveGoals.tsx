// Goal checklist editor with inline add input
"use client"

import { useState } from "react"
import { Plus, Check, X } from "lucide-react"
import type { Goal } from "@/lib/types"

interface ActiveGoalsProps {
  goals: Goal[]
  onToggle: (id: number) => void
  onAdd: (text: string) => void
}

export function ActiveGoals({ goals, onToggle, onAdd }: ActiveGoalsProps) {
  const [adding, setAdding] = useState(false)
  const [input,  setInput]  = useState("")
  const done = goals.filter((g) => g.done).length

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
          <div className="size-6 rounded-md flex items-center justify-center" style={{ backgroundColor: "#4e9e6e18", border: "1px solid #4e9e6e28" }}>
            <span className="text-[10px]" style={{ color: "#4e9e6e" }}>◎</span>
          </div>
          <span className="text-sm font-semibold text-[#ffffff]">Active Goals</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded" style={{ color: "#4e9e6e", backgroundColor: "#4e9e6e15" }}>{done}/{goals.length}</span>
      </div>

      <div className="space-y-1.5">
        {goals.map((g) => (
          <button
            key={g.id}
            onClick={() => onToggle(g.id)}
            className="cursor-pointer w-full flex items-start gap-2 text-left group/goal"
          >
            <span
              className="mt-0.5 flex-shrink-0 size-3.5 rounded flex items-center justify-center border transition-all"
              style={g.done
                ? { backgroundColor: "rgba(78,158,110,0.2)", borderColor: "rgba(78,158,110,0.4)", color: "#4e9e6e" }
                : { borderColor: "#3a3a3a" }}
            >
              {g.done && <Check size={8} strokeWidth={3} />}
            </span>
            <span className={`text-xs leading-relaxed transition-colors ${g.done ? "line-through text-[#606060]" : "text-[#a0a0a0] group-hover/goal:text-[#dadada]"}`}>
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
              onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setAdding(false); setInput("") } }}
              placeholder="New goal…"
              className="cursor-text flex-1 text-xs px-2.5 py-1 rounded border border-[rgba(120,82,238,0.4)] bg-[#252525] text-[#dadada] placeholder:text-[#606060] outline-none"
            />
            <button onClick={commit} className="cursor-pointer text-[#4e9e6e] hover:opacity-80 transition-opacity"><Check size={13} /></button>
            <button onClick={() => { setAdding(false); setInput("") }} className="cursor-pointer text-[#b05050] hover:opacity-80 transition-opacity"><X size={13} /></button>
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
    </div>
  )
}
