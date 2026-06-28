// Manages tech stack, goals, and constraints state with per-project localStorage persistence
"use client"

import { useState, useEffect } from "react"
import { storageGet, storageSet } from "@/lib/storage"
import type { TechTag, Goal, Constraint, SchemaState } from "@/lib/types"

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

interface StoredSchema { t: TechTag[]; g: Goal[]; c: Constraint[] }

export function useSchema(projectId: string): SchemaState {
  const storageKey = `omnimind-schema-${projectId}`

  const [techStack,    setTechStackState]    = useState<TechTag[]>(DEFAULT_TECH)
  const [goals,        setGoalsState]        = useState<Goal[]>(DEFAULT_GOALS)
  const [constraints,  setConstraintsState]  = useState<Constraint[]>(DEFAULT_CONSTRAINTS)

  useEffect(() => {
    const saved = storageGet<StoredSchema>(storageKey)
    if (saved) {
      if (saved.t) setTechStackState(saved.t)
      if (saved.g) setGoalsState(saved.g)
      if (saved.c) setConstraintsState(saved.c)
    } else {
      setTechStackState(DEFAULT_TECH)
      setGoalsState(DEFAULT_GOALS)
      setConstraintsState(DEFAULT_CONSTRAINTS)
    }
  }, [storageKey])

  const persist = (t: TechTag[], g: Goal[], c: Constraint[]) => {
    storageSet<StoredSchema>(storageKey, { t, g, c })
  }

  const setTechStack = (v: TechTag[]) => { setTechStackState(v); persist(v, goals, constraints) }
  const setGoals     = (v: Goal[])    => { setGoalsState(v);     persist(techStack, v, constraints) }
  const setConstraints = (v: Constraint[]) => { setConstraintsState(v); persist(techStack, goals, v) }

  return { techStack, goals, constraints, setTechStack, setGoals, setConstraints }
}
