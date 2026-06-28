"use client"

export type Issue = { label: string; action: string; page: string }

const R = 65
const CX = 80
const CY = 80
const CIRC = 2 * Math.PI * R
const TRACK = 0.75 * CIRC
const GAP = CIRC - TRACK

function statusInfo(score: number): { label: string; color: string } {
  if (score >= 81) return { label: "Optimal",  color: "#7852ee" }
  if (score >= 61) return { label: "Good",     color: "#4e9e6e" }
  if (score >= 41) return { label: "Moderate", color: "#c4a84f" }
  if (score >= 21) return { label: "Weak",     color: "#c47f3a" }
  return               { label: "Critical", color: "#b05050" }
}

export function ContextDebtScore({
  score,
  issues,
  lastSnapshotTime,
  onNavigate,
}: {
  score: number
  issues: Issue[]
  lastSnapshotTime: string | null
  onNavigate: (page: string) => void
}) {
  const { label, color } = statusInfo(score)
  const trackLen = (score / 100) * TRACK

  return (
    <div className="rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-5">
      <div className="flex gap-8 items-start">

        {/* Gauge + timestamp */}
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <svg viewBox="0 0 160 160" width={160} height={160}>
            {/* Background track */}
            <circle
              cx={CX} cy={CY} r={R}
              fill="none"
              stroke="#252525"
              strokeWidth={14}
              strokeDasharray={`${TRACK} ${GAP}`}
              strokeLinecap="round"
              transform={`rotate(135, ${CX}, ${CY})`}
            />
            {/* Score arc */}
            {score > 0 && (
              <circle
                cx={CX} cy={CY} r={R}
                fill="none"
                stroke={color}
                strokeWidth={14}
                strokeDasharray={`${trackLen} ${CIRC - trackLen}`}
                strokeLinecap="round"
                transform={`rotate(135, ${CX}, ${CY})`}
              />
            )}
            {/* Center text */}
            <text
              x={CX} y={CY - 6}
              textAnchor="middle"
              fontSize={34}
              fontWeight={700}
              fill={color}
              fontFamily="Inter, sans-serif"
            >
              {score}
            </text>
            <text
              x={CX} y={CY + 13}
              textAnchor="middle"
              fontSize={11}
              fill="#606060"
              fontFamily="Inter, sans-serif"
            >
              / 100
            </text>
          </svg>
          <p className="text-[10px] text-[#606060] text-center leading-snug">
            {lastSnapshotTime ? `Snapshot ${lastSnapshotTime}` : "No snapshots yet"}
          </p>
        </div>

        {/* Right content */}
        <div className="flex-1 min-w-0 pt-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#606060] mb-2">
            Context Coverage
          </p>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold leading-none" style={{ color }}>
              {label}
            </span>
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded border leading-none"
              style={{ color, backgroundColor: `${color}15`, borderColor: `${color}30` }}
            >
              {score}/100
            </span>
          </div>

          {issues.length === 0 ? (
            <p className="text-xs text-[#4e9e6e]">✓ All context signals are healthy</p>
          ) : (
            <ul className="space-y-3">
              {issues.map((issue) => (
                <li key={issue.action} className="flex items-center gap-2.5">
                  <span className="size-1.5 rounded-full bg-[#4a4a4a] flex-shrink-0" />
                  <span className="text-xs text-[#a0a0a0] flex-1 leading-snug">{issue.label}</span>
                  <button
                    onClick={() => onNavigate(issue.page)}
                    className="cursor-pointer text-[10px] font-semibold px-2.5 py-1 rounded border border-[rgba(120,82,238,0.3)] bg-[rgba(120,82,238,0.08)] text-[#a882ff] hover:bg-[rgba(120,82,238,0.15)] hover:border-[rgba(120,82,238,0.5)] transition-colors whitespace-nowrap flex-shrink-0"
                  >
                    {issue.action}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
