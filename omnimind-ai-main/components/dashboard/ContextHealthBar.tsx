"use client"

import { ShieldCheck, Layers, Target, FolderTree } from "lucide-react"

const METRICS = [
  { icon: ShieldCheck, label: "Context Score", value: "94", unit: "%", color: "#34d399", bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.2)", progress: 94 },
  { icon: Layers,      label: "Stack Tokens",  value: "1.2", unit: "k",  color: "#4dd9e0", bg: "rgba(77,217,224,0.1)",  border: "rgba(77,217,224,0.2)",  progress: 60 },
  { icon: Target,      label: "Goals Done",    value: "2",   unit: "/5", color: "#a882ff", bg: "rgba(168,130,255,0.1)", border: "rgba(168,130,255,0.2)", progress: 40 },
  { icon: FolderTree,  label: "Files Indexed", value: "24",  unit: "",   color: "#fbbf24", bg: "rgba(251,191,36,0.1)",  border: "rgba(251,191,36,0.2)",  progress: 80 },
]

export function ContextHealthBar() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {METRICS.map(({ icon: Icon, label, value, unit, color, bg, border, progress }) => (
        <div
          key={label}
          className="relative rounded-xl p-4 flex flex-col gap-2 border overflow-hidden"
          style={{ background: bg, borderColor: border }}
        >
          {/* Subtle bar at bottom */}
          <div className="absolute bottom-0 left-0 h-0.5 rounded-full transition-all duration-700"
            style={{ width: `${progress}%`, background: color }} />

          <div className="flex items-center justify-between">
            <Icon size={13} style={{ color }} />
            <span className="text-[10px] font-mono text-[#4e4c6a]">{progress}%</span>
          </div>
          <div>
            <p className="text-xl font-bold tracking-tight" style={{ color }}>
              {value}<span className="text-sm font-semibold opacity-70">{unit}</span>
            </p>
            <p className="text-[11px] text-[#8a88a8] mt-0.5">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
