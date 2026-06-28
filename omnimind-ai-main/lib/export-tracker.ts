const SESSION_KEY = "omnimind-session-exports"
const TS_KEY = "omnimind-export-timestamps"

function getSession(): Set<string> {
  try { return new Set<string>(JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? "[]")) }
  catch { return new Set<string>() }
}

function getTimestamps(): Record<string, string> {
  try { return JSON.parse(localStorage.getItem(TS_KEY) ?? "{}") }
  catch { return {} }
}

export function markExported(toolId: string): void {
  try {
    const s = getSession()
    s.add(toolId)
    sessionStorage.setItem(SESSION_KEY, JSON.stringify([...s]))
    const t = getTimestamps()
    t[toolId] = new Date().toISOString()
    localStorage.setItem(TS_KEY, JSON.stringify(t))
  } catch {}
}

export function getExported(): Set<string> {
  return getSession()
}

export type SyncStatus = "synced" | "recent" | "stale"

export function getToolSyncStatus(toolId: string): SyncStatus {
  if (getSession().has(toolId)) return "synced"
  const ts = getTimestamps()[toolId]
  if (!ts) return "stale"
  return new Date(ts).toDateString() === new Date().toDateString() ? "recent" : "stale"
}

export function getLastExportTime(toolId: string): string | null {
  return getTimestamps()[toolId] ?? null
}
