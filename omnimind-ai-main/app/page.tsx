"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { TopBar } from "@/components/dashboard/TopBar"
import { SchemaCards } from "@/components/dashboard/SchemaCards"
import { SmartExport } from "@/components/dashboard/SmartExport"
import { AIToolSelector } from "@/components/dashboard/AIToolSelector"
import { ContextHealthBar } from "@/components/dashboard/ContextHealthBar"

export default function Page() {
  const [activeTools, setActiveTools] = useState<Set<string>>(
    new Set(["claude", "cursor", "chatgpt", "grok"])
  )

  const toggleTool = (id: string) =>
    setActiveTools((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  return (
    <div className="flex min-h-screen bg-[#0d0d12] text-[#eeedf8]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar />

        <main className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* Page header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-bold text-[#eeedf8] tracking-tight text-balance">
                Context Hub
              </h1>
              <p className="text-sm text-[#4e4c6a] mt-1">
                Manage and export your project context for all connected AI tools
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono px-3 py-1.5 rounded-full border border-[rgba(120,82,238,0.3)] bg-[rgba(120,82,238,0.08)] text-[#a882ff]">
              <span className="size-1.5 rounded-full bg-[#7852ee] animate-pulse" />
              Context live
            </div>
          </div>

          {/* Context health */}
          <ContextHealthBar />

          {/* Schema cards 2×2 grid */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-[#eeedf8]">Project Schema</h2>
              <span className="text-[11px] text-[#4e4c6a]">Auto-updated on save</span>
            </div>
            <SchemaCards />
          </section>

          {/* Divider */}
          <div className="h-px bg-[rgba(255,255,255,0.05)]" />

          {/* AI Tool Selector */}
          <AIToolSelector activeTools={activeTools} onToggle={toggleTool} />

          {/* Divider */}
          <div className="h-px bg-[rgba(255,255,255,0.05)]" />

          {/* Smart Export Engine */}
          <SmartExport activeTools={activeTools} />

          {/* Footer spacer */}
          <div className="h-4" />
        </main>
      </div>
    </div>
  )
}
