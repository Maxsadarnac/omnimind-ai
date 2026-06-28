// Memoized context debt score — recalculates only when schema, tools, or exports change
"use client"

import { useMemo, useState, useEffect } from "react"
import { calculateContextDebt } from "@/lib/context-engine"
import { sessionGet } from "@/lib/storage"
import type { ExportSchema, ToolId, ContextDebtResult } from "@/lib/types"

const SESSION_EXPORTS_KEY = "omnimind-session-exports"

interface UseContextDebtResult {
  result: ContextDebtResult
  lastCalculated: Date
}

export function useContextDebt(
  schema: ExportSchema,
  activeTools: Set<ToolId>
): UseContextDebtResult {
  const [sessionExports, setSessionExports] = useState<Set<ToolId>>(new Set())

  useEffect(() => {
    const saved = sessionGet<ToolId[]>(SESSION_EXPORTS_KEY)
    if (saved) setSessionExports(new Set(saved))
  }, [])

  const result = useMemo(
    () => calculateContextDebt(schema, activeTools, sessionExports),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      schema.projectName,
      schema.techStack.length,
      schema.goals.length,
      schema.constraints.length,
      activeTools.size,
      sessionExports.size,
    ]
  )

  const lastCalculated = useMemo(() => new Date(), [result])

  return { result, lastCalculated }
}
