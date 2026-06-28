// All TypeScript types used across OmniMind AI — no `any`

// ── Core domain ──────────────────────────────────────────────────────────────
export interface Project { id: string; name: string; color: string }
export interface TechTag { id: number; label: string }
export interface Goal { id: number; text: string; done: boolean }
export interface Constraint { id: number; text: string; severity: "high" | "medium" | "low" }
export interface ContextSnapshot {
  id: number
  timestamp: string
  label: string
  projectName: string
  techStack: TechTag[]
  goals: Goal[]
  constraints: Constraint[]
  score: number
}

// ── AI Tools ─────────────────────────────────────────────────────────────────
export type ToolId = "claude" | "antigravity" | "chatgpt" | "grok" | "gemini" | string
export interface AITool {
  id: ToolId
  name: string
  vendor: string
  iconId: string
  color: string
  description: string
}

// ── Context scoring ───────────────────────────────────────────────────────────
export interface DebtFactor { label: string; penalty: number; action: string; page: "dashboard" | "context" | "exports" }
export interface ContextDebtResult {
  score: number
  status: "optimal" | "good" | "moderate" | "weak" | "critical"
  color: string
  factors: DebtFactor[]
}
export type DecayStatus = "improving" | "stable" | "decaying"
export interface DecayResult { status: DecayStatus; delta: number }

// ── Export ────────────────────────────────────────────────────────────────────
export type ExportFormat = "claude" | "antigravity" | "chatgpt" | "grok" | "gemini"
export interface ExportSchema { projectName: string; techStack: TechTag[]; goals: Goal[]; constraints: Constraint[] }

// ── Migration ─────────────────────────────────────────────────────────────────
export interface MigrationInput {
  fromTool: string
  toTool: string
  codingStyle: string
  preferredPatterns: string
  keyProjects: string
  techPrefs: string
  yearsContext: string
  extraContext: string
}

// ── Sync tracking ─────────────────────────────────────────────────────────────
export type SyncStatus = "synced" | "recent" | "stale"
export interface ToolSyncState { toolId: ToolId; status: SyncStatus; lastExportedAt: string | null }

// ── Extension capture ─────────────────────────────────────────────────────────
export interface CaptureEvent {
  id: string
  type: "tech-stack" | "goal" | "constraint" | "decision"
  label: string
  timestamp: string
  color: string
}

// ── Token estimation ──────────────────────────────────────────────────────────
export interface TokenEstimate { toolId: ToolId; tokens: number; color: string }

// ── Hook return shapes ────────────────────────────────────────────────────────
export interface ProjectState {
  projects: Project[]
  activeProject: Project
  setActiveProject: (p: Project) => void
  addProject: (name: string, color: string) => void
}
export interface SchemaState {
  techStack: TechTag[]
  goals: Goal[]
  constraints: Constraint[]
  setTechStack: (v: TechTag[]) => void
  setGoals: (v: Goal[]) => void
  setConstraints: (v: Constraint[]) => void
}
