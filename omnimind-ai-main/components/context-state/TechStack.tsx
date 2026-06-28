// Tech stack tag editor with keyword-based color mapping
"use client"

import { useState } from "react"
import { Plus, Check, X } from "lucide-react"
import type { TechTag } from "@/lib/types"

function tagColor(label: string): string {
  const l = label.toLowerCase()
  if (/typescript|\.ts$/.test(l))           return "#5a8fcc"
  if (/css|tailwind|sass|scss/.test(l))      return "#b05fa0"
  if (/json|yaml|toml/.test(l))              return "#c4a84f"
  if (/next\.?js|react|vue|svelte|nuxt/.test(l)) return "#61dafb"
  if (/postgres|mysql|sqlite|mongo/.test(l)) return "#336791"
  if (/redis|memcache/.test(l))              return "#dc382d"
  if (/node|deno|bun/.test(l))               return "#68a063"
  if (/golang|^go$/.test(l))                 return "#00acd7"
  if (/python|django|flask/.test(l))         return "#ffd43b"
  if (/rust/.test(l))                        return "#ce422b"
  if (/trpc|graphql/.test(l))                return "#e535ab"
  if (/zod|drizzle|prisma/.test(l))          return "#c4a84f"
  return "#a0a0a0"
}

interface TechStackProps {
  tags: TechTag[]
  onAdd: (label: string) => void
  onRemove: (id: number) => void
}

export function TechStack({ tags, onAdd, onRemove }: TechStackProps) {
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
          <div className="size-6 rounded-md flex items-center justify-center" style={{ backgroundColor: "#7852ee18", border: "1px solid #7852ee28" }}>
            <span className="text-[10px]" style={{ color: "#7852ee" }}>⚡</span>
          </div>
          <span className="text-sm font-semibold text-[#ffffff]">Tech Stack</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded" style={{ color: "#7852ee", backgroundColor: "#7852ee15" }}>{tags.length}</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => {
          const color = tagColor(t.label)
          return (
            <span
              key={t.id}
              className="group/tag flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded border"
              style={{ color, borderColor: `${color}30`, backgroundColor: `${color}12` }}
            >
              {t.label}
              <button
                onClick={() => onRemove(t.id)}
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
              onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setAdding(false); setInput("") } }}
              placeholder="React, Go…"
              className="cursor-text text-[11px] w-24 px-2 py-0.5 rounded border border-[rgba(120,82,238,0.4)] bg-[#252525] text-[#dadada] placeholder:text-[#606060] outline-none"
            />
            <button onClick={commit} className="cursor-pointer text-[#4e9e6e] hover:opacity-80 transition-opacity"><Check size={12} /></button>
            <button onClick={() => { setAdding(false); setInput("") }} className="cursor-pointer text-[#b05050] hover:opacity-80 transition-opacity"><X size={12} /></button>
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
    </div>
  )
}
