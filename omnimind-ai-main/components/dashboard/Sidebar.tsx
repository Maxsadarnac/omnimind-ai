"use client"

import { useState } from "react"
import {
  ChevronDown,
  LayoutDashboard,
  FolderKanban,
  Settings,
  HelpCircle,
  Plus,
  Zap,
  GitBranch,
  Users,
  Bell,
  Check,
} from "lucide-react"

const PROJECTS = [
  { id: "1", name: "omni-api-gateway", env: "Production", color: "#7852ee" },
  { id: "2", name: "chat-inference-svc", env: "Staging", color: "#4dd9e0" },
  { id: "3", name: "vector-db-client", env: "Development", color: "#34d399" },
  { id: "4", name: "agent-orchestrator", env: "Development", color: "#fbbf24" },
]

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Context Hub", active: true },
  { icon: FolderKanban, label: "Projects", badge: "4" },
  { icon: GitBranch, label: "History" },
  { icon: Zap, label: "Automations" },
  { icon: Users, label: "Team" },
]

export function Sidebar() {
  const [activeProject, setActiveProject] = useState(PROJECTS[0])
  const [open, setOpen] = useState(false)

  return (
    <aside className="flex flex-col w-64 min-h-screen border-r border-[rgba(255,255,255,0.07)] bg-[#0d0d12]">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 h-14 border-b border-[rgba(255,255,255,0.07)]">
        <div className="relative size-7 flex-shrink-0">
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#7852ee] to-[#a882ff] opacity-90" />
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M7.5 1L13 4.5V10.5L7.5 14L2 10.5V4.5L7.5 1Z" fill="white" fillOpacity="0.9" />
              <path d="M7.5 5L10.5 6.75V10.25L7.5 12L4.5 10.25V6.75L7.5 5Z" fill="white" fillOpacity="0.3" />
            </svg>
          </div>
        </div>
        <div>
          <span className="font-semibold text-sm text-[#eeedf8] tracking-tight">OmniMind</span>
          <span className="ml-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-[rgba(120,82,238,0.2)] text-[#a882ff] leading-none">AI</span>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button className="relative p-1.5 rounded-md hover:bg-[rgba(255,255,255,0.05)] text-[#4e4c6a] hover:text-[#8a88a8] transition-colors">
            <Bell size={14} />
            <span className="absolute top-1 right-1 size-1.5 rounded-full bg-[#7852ee]" />
          </button>
        </div>
      </div>

      {/* Project Switcher */}
      <div className="px-3 pt-3 pb-2">
        <p className="px-2 mb-1.5 text-[10px] font-medium uppercase tracking-widest text-[#4e4c6a]">Active Project</p>
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#13131a] hover:bg-[#1a1a26] transition-colors group"
          >
            <span
              className="size-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: activeProject.color }}
            />
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-medium text-[#eeedf8] truncate">{activeProject.name}</p>
              <p className="text-[10px] text-[#4e4c6a]">{activeProject.env}</p>
            </div>
            <ChevronDown
              size={13}
              className={`text-[#4e4c6a] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </button>

          {open && (
            <div className="absolute left-0 right-0 top-full mt-1 z-50 rounded-lg border border-[rgba(255,255,255,0.1)] bg-[#1a1a26] shadow-xl overflow-hidden">
              {PROJECTS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { setActiveProject(p); setOpen(false) }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                >
                  <span className="size-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-xs font-medium text-[#eeedf8] truncate">{p.name}</p>
                    <p className="text-[10px] text-[#4e4c6a]">{p.env}</p>
                  </div>
                  {p.id === activeProject.id && <Check size={12} className="text-[#7852ee]" />}
                </button>
              ))}
              <div className="border-t border-[rgba(255,255,255,0.07)] p-1">
                <button className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[#7852ee] hover:bg-[rgba(120,82,238,0.1)] transition-colors text-xs font-medium">
                  <Plus size={12} /> New Project
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-0.5">
        <p className="px-2 mb-1.5 mt-2 text-[10px] font-medium uppercase tracking-widest text-[#4e4c6a]">Navigation</p>
        {NAV_ITEMS.map(({ icon: Icon, label, active, badge }) => (
          <button
            key={label}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-all ${
              active
                ? "bg-[rgba(120,82,238,0.15)] text-[#a882ff] font-medium"
                : "text-[#8a88a8] hover:text-[#eeedf8] hover:bg-[rgba(255,255,255,0.04)]"
            }`}
          >
            <Icon size={15} className={active ? "text-[#7852ee]" : ""} />
            <span className="flex-1 text-left">{label}</span>
            {badge && (
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[rgba(120,82,238,0.2)] text-[#a882ff]">
                {badge}
              </span>
            )}
            {active && (
              <span className="size-1.5 rounded-full bg-[#7852ee]" />
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-[rgba(255,255,255,0.07)] space-y-0.5">
        <button className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-[#8a88a8] hover:text-[#eeedf8] hover:bg-[rgba(255,255,255,0.04)] transition-all">
          <Settings size={15} /> Settings
        </button>
        <button className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-[#8a88a8] hover:text-[#eeedf8] hover:bg-[rgba(255,255,255,0.04)] transition-all">
          <HelpCircle size={15} /> Documentation
        </button>
        <div className="flex items-center gap-2.5 px-2.5 py-2 mt-1 rounded-lg bg-[rgba(120,82,238,0.08)] border border-[rgba(120,82,238,0.2)]">
          <div className="size-7 rounded-full bg-gradient-to-br from-[#7852ee] to-[#a882ff] flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
            D
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#eeedf8] truncate">dev@omnimind.ai</p>
            <p className="text-[10px] text-[#4e4c6a]">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
