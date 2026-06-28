import type { TechTag, Goal, Constraint } from "./schema-context"

export type ExportSchema = {
  projectName: string
  techStack: TechTag[]
  goals: Goal[]
  constraints: Constraint[]
}

export function generateExportContent(toolId: string, schema: ExportSchema): string {
  const { projectName, techStack, goals, constraints } = schema

  const stack = techStack.map((t) => t.label).join(" · ")
  const goalList = goals.map((g) => `- [${g.done ? "x" : " "}] ${g.text}`).join("\n")
  const constraintList = constraints.map((c) => `- ${c.text}`).join("\n")

  const base = `# Project: ${projectName}

## Tech Stack
${stack}

## Active Goals
${goalList}

## Constraints & Rules
${constraintList}`

  switch (toolId) {
    case "claude":
      return `<!-- CLAUDE.md -->\n\n${base}\n\n## Claude Instructions\nRead this file at the start of every session. Adhere to all constraints listed above. Ask clarifying questions before making large architectural changes.`
    case "antigravity":
      return `# .antigravityrules\n\n${base}\n\n## Antigravity Instructions\nFollow these constraints strictly. Default to TypeScript strict mode. Prefer the patterns established in this project over generic solutions.`
    case "chatgpt":
      return `You are an expert developer working on the ${projectName} project.\n\n${base}\n\nAlways respond with code that adheres to the constraints above. Be concise and idiomatic.`
    case "grok":
      return `<context>\n${base}\n</context>\n\nAnalyze this project context before answering any code questions. Your responses should align with the established tech stack and respect all listed constraints.`
    case "gemini":
      return `## Project Context for Gemini\n\n${base}\n\nUse this context to provide accurate, project-aware responses. Prioritize the listed tech stack and follow all constraints in every suggestion.`
    default:
      return base
  }
}
