// Manages active project selection and project list with localStorage persistence
"use client"

import { useState, useEffect } from "react"
import { storageGet, storageSet } from "@/lib/storage"
import type { Project, ProjectState } from "@/lib/types"

const INITIAL_PROJECTS: Project[] = [
  { id: "1", name: "omni-api-gateway",     color: "#7852ee" },
  { id: "2", name: "chat-inference-svc",   color: "#5a8fcc" },
  { id: "3", name: "vector-db-client",     color: "#4e9e6e" },
  { id: "4", name: "agent-orchestrator",   color: "#c47f3a" },
]

const PROJECTS_KEY      = "omnimind-projects"
const ACTIVE_PROJECT_KEY = "omnimind-active-project"

export function useProject(): ProjectState {
  const [projects,       setProjects]       = useState<Project[]>(INITIAL_PROJECTS)
  const [activeProject,  setActiveProjectState] = useState<Project>(INITIAL_PROJECTS[0])

  useEffect(() => {
    const savedProjects = storageGet<Project[]>(PROJECTS_KEY)
    const savedActive   = storageGet<Project>(ACTIVE_PROJECT_KEY)
    if (savedProjects && savedProjects.length > 0) setProjects(savedProjects)
    if (savedActive) setActiveProjectState(savedActive)
  }, [])

  const setActiveProject = (p: Project) => {
    setActiveProjectState(p)
    storageSet<Project>(ACTIVE_PROJECT_KEY, p)
  }

  const addProject = (name: string, color: string) => {
    const p: Project = { id: String(Date.now()), name, color }
    const next = [...projects, p]
    setProjects(next)
    storageSet<Project[]>(PROJECTS_KEY, next)
    setActiveProject(p)
  }

  return { projects, activeProject, setActiveProject, addProject }
}
