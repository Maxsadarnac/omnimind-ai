"use client"

import { LayoutDashboard, Database, Download, Plus, Settings, ChevronRight } from "lucide-react"
import { useToast } from "@/lib/toast-context"

export type Project = { id: string; name: string; color: string }

export const PROJECTS: Project[] = [
  { id: "1", name: "omni-api-gateway", color: "#7852ee" },
  { id: "2", name: "chat-inference-svc", color: "#5a8fcc" },
  { id: "3", name: "vector-db-client", color: "#4e9e6e" },
  { id: "4", name: "agent-orchestrator", color: "#c47f3a" },
]

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard",    icon: LayoutDashboard },
  { id: "context",   label: "Context State", icon: Database },
  { id: "exports",   label: "Exports",      icon: Download },
]

export function Sidebar({
  activePage,
  activeProject,
  onNavChange,
  onProjectChange,
}: {
  activePage: string
  activeProject: Project
  onNavChange: (id: string) => void
  onProjectChange: (p: Project) => void
}) {
  const showToast = useToast()

  return (
    <aside className="flex flex-col w-[220px] min-h-screen border-r border-[#2e2e2e] bg-[#1e1e1e] flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-[#2e2e2e] flex-shrink-0">
        <div
          className="size-7 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #7852ee, #9b72ff)" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1.5L12 4.75V10.25L7 13.5L2 10.25V4.75L7 1.5Z" fill="white" fillOpacity="0.9" />
            <path d="M7 5.5L9.5 7V10L7 11.5L4.5 10V7L7 5.5Z" fill="white" fillOpacity="0.35" />
          </svg>
        </div>
        <span className="font-semibold text-sm text-[#ffffff] tracking-tight">OmniMind</span>
      </div>

      {/* Nav */}
      <nav className="px-2 pt-4 pb-2 space-y-0.5">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activePage === id
          return (
            <button
              key={id}
              onClick={() => onNavChange(id)}
              className={`cursor-pointer w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-left transition-colors font-medium ${
                active
                  ? "bg-[rgba(120,82,238,0.15)] text-[#a882ff]"
                  : "text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-[#dadada]"
              }`}
            >
              <Icon size={14} style={{ color: active ? "#7852ee" : "currentColor" }} />
              <span className="flex-1">{label}</span>
              {active && <span className="size-1.5 rounded-full bg-[#7852ee]" />}
            </button>
          )
        })}
      </nav>

      {/* Divider */}
      <div className="mx-2 my-2 h-px bg-[#2e2e2e]" />

      {/* Projects */}
      <div className="px-2 py-1 flex-1 min-h-0">
        <p className="px-2.5 mb-2 text-[10px] font-semibold uppercase tracking-widest text-[#606060]">
          Projects
        </p>
        <div className="space-y-0.5">
          {PROJECTS.map((p) => {
            const active = activeProject.id === p.id
            return (
              <button
                key={p.id}
                onClick={() => onProjectChange(p)}
                className={`cursor-pointer w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors font-medium ${
                  active
                    ? "bg-[#252525] text-[#ffffff]"
                    : "text-[#a0a0a0] hover:bg-[#252525] hover:text-[#dadada]"
                }`}
              >
                <span className="size-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                <span className="flex-1 truncate">{p.name}</span>
                {active && <ChevronRight size={11} className="opacity-40 flex-shrink-0" />}
              </button>
            )
          })}
        </div>

        <button
          onClick={() => showToast("New project flow coming soon", "info")}
          className="cursor-pointer w-full flex items-center gap-2 px-2.5 py-1.5 mt-2 rounded-lg text-xs text-[#606060] hover:text-[#7852ee] hover:bg-[rgba(120,82,238,0.08)] transition-colors font-medium"
        >
          <Plus size={12} />
          New project
        </button>
      </div>

      {/* Footer */}
      <div className="p-2 border-t border-[#2e2e2e] space-y-0.5">
        <button
          onClick={() => showToast("Settings panel coming soon", "info")}
          className="cursor-pointer w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-[#dadada] transition-colors"
        >
          <Settings size={14} />
          Settings
        </button>
        <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-[#252525]">
          <div
            className="size-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #7852ee, #9b72ff)" }}
          >
            M
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#ffffff] truncate">maxcs7526</p>
            <p className="text-[10px] text-[#606060]">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
