"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type TechTag = { id: number; label: string }
export type Goal = { id: number; text: string; done: boolean }
export type Constraint = { id: number; text: string; severity: "high" | "medium" | "low" }

interface SchemaCtx {
  projectName: string
  techStack: TechTag[]
  goals: Goal[]
  constraints: Constraint[]
  setTechStack: (v: TechTag[]) => void
  setGoals: (v: Goal[]) => void
  setConstraints: (v: Constraint[]) => void
}

const DEFAULT_TECH: TechTag[] = [
  { id: 1, label: "Next.js 15" },
  { id: 2, label: "TypeScript" },
  { id: 3, label: "PostgreSQL" },
  { id: 4, label: "Drizzle ORM" },
  { id: 5, label: "Redis" },
  { id: 6, label: "Tailwind CSS" },
  { id: 7, label: "tRPC" },
  { id: 8, label: "Zod" },
]

const DEFAULT_GOALS: Goal[] = [
  { id: 1, text: "Implement streaming chat endpoint", done: true },
  { id: 2, text: "Add vector search for context retrieval", done: true },
  { id: 3, text: "Migrate auth to Better Auth", done: false },
  { id: 4, text: "Write OpenAPI spec for v2 routes", done: false },
  { id: 5, text: "Set up CI/CD pipeline on Vercel", done: false },
]

const DEFAULT_CONSTRAINTS: Constraint[] = [
  { id: 1, text: "No direct DB mutations in route handlers", severity: "high" },
  { id: 2, text: "All API responses must include request ID", severity: "medium" },
  { id: 3, text: "Use Zod for all input validation", severity: "high" },
  { id: 4, text: "Max bundle size: 200kB per route", severity: "low" },
  { id: 5, text: "Prefer server components over client", severity: "medium" },
]

const Ctx = createContext<SchemaCtx | null>(null)

export function SchemaProvider({ projectName, children }: { projectName: string; children: ReactNode }) {
  const [techStack, setTechStack] = useState<TechTag[]>(DEFAULT_TECH)
  const [goals, setGoals] = useState<Goal[]>(DEFAULT_GOALS)
  const [constraints, setConstraints] = useState<Constraint[]>(DEFAULT_CONSTRAINTS)

  const storageKey = `omnimind-schema-${projectName}`

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved) {
        const { t, g, c } = JSON.parse(saved)
        if (t) setTechStack(t)
        if (g) setGoals(g)
        if (c) setConstraints(c)
      }
    } catch {}
  }, [storageKey])

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ t: techStack, g: goals, c: constraints }))
    } catch {}
  }, [storageKey, techStack, goals, constraints])

  return (
    <Ctx.Provider value={{ projectName, techStack, goals, constraints, setTechStack, setGoals, setConstraints }}>
      {children}
    </Ctx.Provider>
  )
}

export function useSchema() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useSchema must be used within SchemaProvider")
  return ctx
}
