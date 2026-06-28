"use client"

import { useState } from "react"
import { Sidebar, PROJECTS, type Project } from "@/components/dashboard/Sidebar"
import { TopBar } from "@/components/dashboard/TopBar"
import { DashboardView } from "@/components/DashboardView"
import { SchemaGrid } from "@/components/SchemaGrid"
import { ToolSelector } from "@/components/ToolSelector"
import { ExportEngine } from "@/components/ExportEngine"
import { ToastProvider } from "@/lib/toast-context"
import { SchemaProvider } from "@/lib/schema-context"
import { TokenEstimator } from "@/components/TokenEstimator"
import { ExportLockedPreview } from "@/components/ExportLockedPreview"
import { GitHubBanner } from "@/components/GitHubBanner"
import { FileDropZone } from "@/components/FileDropZone"

type Page = "dashboard" | "context" | "exports"

export default function App() {
  const [activePage, setActivePage] = useState<Page>("dashboard")
  const [activeProject, setActiveProject] = useState<Project>(PROJECTS[0])
  const [activeTools, setActiveTools] = useState<Set<string>>(
    new Set(["claude", "antigravity", "chatgpt", "grok"])
  )

  const toggleTool = (id: string) =>
    setActiveTools((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  // Switching project resets schema by remounting SchemaProvider with a new key
  const handleProjectChange = (p: Project) => {
    setActiveProject(p)
  }

  return (
    <ToastProvider>
      <SchemaProvider key={activeProject.id} projectName={activeProject.name}>
        <div className="flex h-screen bg-[#111111] text-[#dadada] overflow-hidden">
          <Sidebar
            activePage={activePage}
            activeProject={activeProject}
            onNavChange={(id) => setActivePage(id as Page)}
            onProjectChange={handleProjectChange}
          />

          <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
            <TopBar projectName={activeProject.name} activePage={activePage} />

            {activePage === "context" && <TokenEstimator />}

            <main className="flex-1 overflow-y-auto px-6 py-7">
              {activePage === "dashboard" && (
                <DashboardView
                  activeTools={activeTools}
                  projectName={activeProject.name}
                  onNavigate={(page) => setActivePage(page as Page)}
                />
              )}

              {activePage === "context" && (
                <div className="space-y-5">
                  <GitHubBanner />
                  <FileDropZone />
                  <SchemaGrid />
                </div>
              )}

              {activePage === "exports" && (
                <div className="space-y-8">
                  <div id="tool-selector-anchor">
                    <ToolSelector activeTools={activeTools} onToggle={toggleTool} />
                  </div>
                  <div className="h-px bg-[#2e2e2e]" />
                  {activeTools.size === 0 ? (
                    <ExportLockedPreview
                      onGoToTools={() =>
                        document.getElementById("tool-selector-anchor")?.scrollIntoView({ behavior: "smooth" })
                      }
                    />
                  ) : (
                    <ExportEngine activeTools={activeTools} />
                  )}
                </div>
              )}

            </main>
          </div>
        </div>
      </SchemaProvider>
    </ToastProvider>
  )
}
