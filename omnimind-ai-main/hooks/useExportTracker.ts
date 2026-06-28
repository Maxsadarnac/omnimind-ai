// Session and persistent export timestamp tracking per tool
"use client"

import { sessionGet, sessionSet, storageGet, storageSet } from "@/lib/storage"
import type { ToolId, SyncStatus } from "@/lib/types"

const SESSION_KEY = "omnimind-session-exports"
const TS_KEY      = "omnimind-export-timestamps"

function getSessionSet(): Set<ToolId> {
  const saved = sessionGet<ToolId[]>(SESSION_KEY)
  return new Set(saved ?? [])
}

function getTimestamps(): Record<ToolId, string> {
  return storageGet<Record<ToolId, string>>(TS_KEY) ?? {}
}

export function useExportTracker() {
  const markExported = (toolId: ToolId): void => {
    const s = getSessionSet()
    s.add(toolId)
    sessionSet<ToolId[]>(SESSION_KEY, [...s])
    const t = getTimestamps()
    t[toolId] = new Date().toISOString()
    storageSet<Record<ToolId, string>>(TS_KEY, t)
  }

  const getSessionExports = (): Set<ToolId> => getSessionSet()

  const getToolSyncStatus = (toolId: ToolId): SyncStatus => {
    if (getSessionSet().has(toolId)) return "synced"
    const ts = getTimestamps()[toolId]
    if (!ts) return "stale"
    return new Date(ts).toDateString() === new Date().toDateString() ? "recent" : "stale"
  }

  const getLastExportTime = (toolId: ToolId): string | null => {
    return getTimestamps()[toolId] ?? null
  }

  return { markExported, getSessionExports, getToolSyncStatus, getLastExportTime }
}
