import type { TechTag, Goal, Constraint } from "@/lib/schema-context"

export function calcSchemaScore(
  techStack: TechTag[],
  goals: Goal[],
  constraints: Constraint[]
): number {
  let d = 0
  if (techStack.length === 0) d += 20
  if (goals.length < 3) d += 15
  if (constraints.length === 0) d += 15
  return Math.max(0, 100 - d)
}
