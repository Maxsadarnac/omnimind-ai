// Pure functions for scoring, token estimation, export generation, and migration — no side effects

import { THEME } from "./constants"
import type {
  ExportSchema,
  ExportFormat,
  AITool,
  ToolId,
  TechTag,
  Goal,
  Constraint,
  ContextDebtResult,
  DebtFactor,
  DecayResult,
  MigrationInput,
  ContextSnapshot,
} from "./types"

// ── Scoring matrix ────────────────────────────────────────────────────────────

const SCORING_MATRIX = {
  emptyTechStack:        { weight: 0.20, penalty: 20, label: "Tech stack is empty" },
  insufficientGoals:     { weight: 0.15, penalty: 15, label: "Fewer than 3 goals defined" },
  noConstraints:         { weight: 0.15, penalty: 15, label: "No constraints defined" },
  noToolsConnected:      { weight: 0.15, penalty: 15, label: "No AI tools connected" },
  unexportedToolPenalty: { weight: 0.05, penalty: 5,  label: "Tool not synced this session" },
} as const

// ── Status helpers ────────────────────────────────────────────────────────────

export function getStatusLabel(score: number): ContextDebtResult["status"] {
  if (score >= 81) return "optimal"
  if (score >= 61) return "good"
  if (score >= 41) return "moderate"
  if (score >= 21) return "weak"
  return "critical"
}

export function getStatusColor(score: number): string {
  if (score >= 81) return THEME.accent
  if (score >= 61) return THEME.success
  if (score >= 41) return THEME.json
  if (score >= 21) return THEME.warning
  return THEME.error
}

// ── Schema-only score (for snapshot history) ──────────────────────────────────

export function calcSchemaScore(
  techStack: TechTag[],
  goals: Goal[],
  constraints: Constraint[]
): number {
  let deduction = 0
  if (techStack.length === 0) deduction += SCORING_MATRIX.emptyTechStack.penalty
  if (goals.length < 3)       deduction += SCORING_MATRIX.insufficientGoals.penalty
  if (constraints.length === 0) deduction += SCORING_MATRIX.noConstraints.penalty
  return Math.max(0, 100 - deduction)
}

// ── Full context debt score ───────────────────────────────────────────────────

export function calculateContextDebt(
  schema: ExportSchema,
  activeTools: Set<ToolId>,
  sessionExports: Set<ToolId>
): ContextDebtResult {
  const factors: DebtFactor[] = []
  let deduction = 0

  if (schema.techStack.length === 0) {
    deduction += SCORING_MATRIX.emptyTechStack.penalty
    factors.push({
      label: "Tech stack is empty — add languages and frameworks",
      penalty: SCORING_MATRIX.emptyTechStack.penalty,
      action: "Add tech stack →",
      page: "context",
    })
  }

  if (schema.goals.length < 3) {
    deduction += SCORING_MATRIX.insufficientGoals.penalty
    factors.push({
      label: `Only ${schema.goals.length} goal${schema.goals.length !== 1 ? "s" : ""} defined — add at least 3`,
      penalty: SCORING_MATRIX.insufficientGoals.penalty,
      action: "Add goals →",
      page: "context",
    })
  }

  if (schema.constraints.length === 0) {
    deduction += SCORING_MATRIX.noConstraints.penalty
    factors.push({
      label: "No constraints defined — add coding rules",
      penalty: SCORING_MATRIX.noConstraints.penalty,
      action: "Add constraints →",
      page: "context",
    })
  }

  if (activeTools.size === 0) {
    deduction += SCORING_MATRIX.noToolsConnected.penalty
    factors.push({
      label: "No AI tools connected",
      penalty: SCORING_MATRIX.noToolsConnected.penalty,
      action: "Connect a tool →",
      page: "exports",
    })
  } else {
    const unexported = [...activeTools].filter((id) => !sessionExports.has(id))
    if (unexported.length > 0) {
      const pen = unexported.length * SCORING_MATRIX.unexportedToolPenalty.penalty
      deduction += pen
      factors.push({
        label: `${unexported.length} tool${unexported.length > 1 ? "s" : ""} not synced this session`,
        penalty: pen,
        action: "Export to tools →",
        page: "exports",
      })
    }
  }

  const score = Math.max(0, 100 - deduction)
  return { score, status: getStatusLabel(score), color: getStatusColor(score), factors }
}

// ── Token estimation ──────────────────────────────────────────────────────────

const TOKEN_CONFIG: Record<string, { baseOverhead: number; formatMultiplier: number }> = {
  claude:      { baseOverhead: 50, formatMultiplier: 1.2 },
  antigravity: { baseOverhead: 30, formatMultiplier: 1.1 },
  chatgpt:     { baseOverhead: 40, formatMultiplier: 1.0 },
  grok:        { baseOverhead: 60, formatMultiplier: 1.15 },
  gemini:      { baseOverhead: 45, formatMultiplier: 1.1 },
}

function countTokens(text: string): number {
  return Math.ceil(
    text.split(/[\s.,;:!?()\[\]{}'"`]+/).filter(Boolean).length * 1.3
  )
}

export function estimateTokens(schema: ExportSchema, tool: AITool): number {
  const cfg = TOKEN_CONFIG[tool.id] ?? { baseOverhead: 40, formatMultiplier: 1.0 }
  const content = generateExport(schema, tool.id as ExportFormat)
  return Math.ceil(countTokens(content) * cfg.formatMultiplier) + cfg.baseOverhead
}

// ── Export generation ─────────────────────────────────────────────────────────

export function generateExport(schema: ExportSchema, toolId: ExportFormat | string): string {
  const { projectName, techStack, goals, constraints } = schema
  const stack = techStack.map((t) => t.label).join(", ")
  const goalList = goals.map((g) => `- [${g.done ? "x" : " "}] ${g.text}`).join("\n")
  const constraintList = constraints.map((c) => `- [${c.severity.toUpperCase()}] ${c.text}`).join("\n")

  switch (toolId) {
    case "claude":
      return [
        `<!-- CLAUDE.md — ${projectName} -->`,
        ``,
        `## Tech Stack`,
        stack || "(none defined)",
        ``,
        `## Active Goals`,
        goalList || "(none defined)",
        ``,
        `## Constraints & Rules`,
        constraintList || "(none defined)",
        ``,
        `## Claude Instructions`,
        `Read this file at the start of every session. Adhere to all constraints listed above.`,
        `Ask clarifying questions before making large architectural changes.`,
        `Default to the established tech stack patterns unless explicitly asked to deviate.`,
      ].join("\n")

    case "antigravity":
      return [
        `# .antigravityrules — ${projectName}`,
        ``,
        `[stack]`,
        ...techStack.map((t) => `${t.label.toLowerCase().replace(/\s+/g, "_")} = true`),
        ``,
        `[goals]`,
        ...goals.map((g, i) => `goal_${i + 1} = ${g.text}`),
        ``,
        `[rules]`,
        ...constraints.map((c, i) => `rule_${i + 1} = [${c.severity}] ${c.text}`),
        ``,
        `[behavior]`,
        `typescript_strict = true`,
        `prefer_established_patterns = true`,
        `ask_before_refactor = true`,
      ].join("\n")

    case "chatgpt":
      return [
        `You are an expert developer working on ${projectName}.`,
        ``,
        `Tech stack: ${stack || "not specified"}.`,
        ``,
        `Current goals: ${goals.map((g) => g.text).join("; ") || "none defined"}.`,
        ``,
        `Hard constraints you must follow: ${constraints.map((c) => c.text).join("; ") || "none defined"}.`,
        ``,
        `Always respond with code that adheres to these constraints. Be concise and idiomatic.`,
        `Prefer the patterns established in this project over generic solutions.`,
        `Ask before making large architectural changes.`,
      ].join("\n")

    case "grok":
      return [
        `<context>`,
        `  <project>${projectName}</project>`,
        `  <stack>`,
        ...techStack.map((t) => `    <technology>${t.label}</technology>`),
        `  </stack>`,
        `  <goals>`,
        ...goals.map((g) => `    <goal done="${g.done}">${g.text}</goal>`),
        `  </goals>`,
        `  <constraints>`,
        ...constraints.map((c) => `    <rule severity="${c.severity}">${c.text}</rule>`),
        `  </constraints>`,
        `  <instructions>`,
        `    Analyze this project context before answering any code questions.`,
        `    Your responses should align with the established tech stack and respect all listed constraints.`,
        `  </instructions>`,
        `</context>`,
      ].join("\n")

    case "gemini":
      return [
        `## Project Context for Gemini`,
        ``,
        `**Project:** ${projectName}`,
        ``,
        `### Tech Stack`,
        stack || "(none defined)",
        ``,
        `### Active Goals`,
        goalList || "(none defined)",
        ``,
        `### Constraints & Rules`,
        constraintList || "(none defined)",
        ``,
        `### Instructions`,
        `Use this context to provide accurate, project-aware responses.`,
        `Prioritize the listed tech stack and follow all constraints in every suggestion.`,
        `Prefer server-side patterns and established project conventions.`,
      ].join("\n")

    default: {
      const base = [
        `# Project: ${projectName}`,
        ``,
        `## Tech Stack`,
        stack || "(none defined)",
        ``,
        `## Active Goals`,
        goalList || "(none defined)",
        ``,
        `## Constraints & Rules`,
        constraintList || "(none defined)",
      ].join("\n")
      return base
    }
  }
}

// ── Migration bootstrap ───────────────────────────────────────────────────────

export function generateMigrationBootstrap(input: MigrationInput): string {
  const { fromTool, toTool, codingStyle, preferredPatterns, keyProjects, techPrefs, yearsContext, extraContext } = input
  return [
    `# Memory Bootstrap — ${fromTool} → ${toTool}`,
    `# Paste this at the start of your first session with ${toTool}.`,
    ``,
    `## Context Transfer`,
    `Migrating accumulated context from ${fromTool}. Please treat this as the foundation of our working relationship.`,
    ``,
    `## Coding Style`,
    codingStyle || "Not specified.",
    ``,
    `## Preferred Patterns`,
    preferredPatterns || "Not specified.",
    ``,
    `## Key Projects`,
    keyProjects || "Not specified.",
    ``,
    `## Tech Preferences`,
    techPrefs || "Not specified.",
    ``,
    `## Experience Context`,
    yearsContext || "Not specified.",
    ``,
    `## Additional Instructions`,
    extraContext || "Not specified.",
    ``,
    `---`,
    `This context was exported from OmniMind AI. Keep these preferences in mind for all future sessions.`,
  ].join("\n")
}

// ── Decay tracking ────────────────────────────────────────────────────────────

export function getDecayStatus(snapshots: ContextSnapshot[]): DecayResult {
  if (snapshots.length < 2) return { status: "stable", delta: 0 }
  const first = snapshots[0].score
  const last  = snapshots[snapshots.length - 1].score
  const delta = last - first
  if (delta > 5)  return { status: "improving", delta }
  if (delta < -5) return { status: "decaying",  delta }
  return { status: "stable", delta }
}
