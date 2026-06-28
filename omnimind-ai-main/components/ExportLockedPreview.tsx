"use client"

import { Lock, ArrowRight } from "lucide-react"

const PREVIEW_CONTENT = `# CLAUDE.md — omni-api-gateway
## Tech Stack
- Runtime: Next.js 15, TypeScript
- Database: PostgreSQL + Drizzle ORM
- Cache: Redis

## Active Goals
- [ ] Migrate auth to Better Auth
- [ ] Write OpenAPI spec for v2 routes

## Constraints
- No direct DB mutations in route handlers
- Zod validation on all inputs`

export function ExportLockedPreview({ onGoToTools }: { onGoToTools: () => void }) {
  return (
    <div className="relative rounded-lg overflow-hidden border border-[#2e2e2e]">
      {/* Blurred preview content */}
      <div
        className="select-none pointer-events-none"
        style={{ filter: "blur(4px)", userSelect: "none" }}
        aria-hidden
      >
        {/* Simulate 3 export cards */}
        <div className="bg-[#1e1e1e] p-4 space-y-1.5">
          <div className="flex items-center gap-2 mb-3">
            <div className="size-7 rounded-lg bg-[#f9731618]" />
            <div className="flex-1">
              <div className="h-3 w-32 rounded bg-[#2e2e2e]" />
              <div className="h-2 w-20 rounded bg-[#252525] mt-1" />
            </div>
            <div className="h-6 w-16 rounded bg-[#2e2e2e]" />
          </div>
          <pre className="text-[10px] font-mono text-[#606060] leading-relaxed bg-[#0d0d0d] rounded-lg p-3 border border-[#2e2e2e]">
            {PREVIEW_CONTENT}
          </pre>
          <div className="flex gap-2 mt-2">
            <div className="h-7 flex-1 rounded-lg bg-[#252525]" />
            <div className="h-7 w-28 rounded-lg bg-[#252525]" />
          </div>
        </div>

        <div className="bg-[#1a1a1a] border-t border-[#2e2e2e] p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="size-7 rounded-lg bg-[#5a8fcc18]" />
            <div className="flex-1">
              <div className="h-3 w-28 rounded bg-[#2e2e2e]" />
              <div className="h-2 w-16 rounded bg-[#252525] mt-1" />
            </div>
            <div className="h-6 w-14 rounded bg-[#2e2e2e]" />
          </div>
          <div className="h-16 rounded-lg bg-[#0d0d0d] border border-[#2e2e2e]" />
        </div>

        <div className="bg-[#181818] border-t border-[#2e2e2e] p-4 opacity-70">
          <div className="flex items-center gap-2 mb-2">
            <div className="size-7 rounded-lg bg-[#4e9e6e18]" />
            <div className="flex-1">
              <div className="h-3 w-24 rounded bg-[#2e2e2e]" />
            </div>
          </div>
          <div className="h-12 rounded-lg bg-[#0d0d0d] border border-[#2e2e2e]" />
        </div>
      </div>

      {/* Lock overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-[rgba(17,17,17,0.55)]">
        <div className="flex flex-col items-center gap-3 text-center px-8 py-6 rounded-xl border border-[#3a3a3a] bg-[#1e1e1e] shadow-2xl">
          <div className="size-10 rounded-full bg-[#252525] border border-[#3a3a3a] flex items-center justify-center">
            <Lock size={18} className="text-[#606060]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#ffffff]">Connect a tool to unlock exports</p>
            <p className="text-[11px] text-[#606060] mt-1">
              Enable at least one AI tool above to generate exports
            </p>
          </div>
          <button
            onClick={onGoToTools}
            className="cursor-pointer flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #7852ee, #9b72ff)" }}
          >
            Go to AI Tools <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
