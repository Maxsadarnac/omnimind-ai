// Centered empty state with icon, title, subtitle, and optional action button
import type { ElementType } from "react"

interface EmptyStateProps {
  icon: ElementType
  title: string
  subtitle: string
  action?: { label: string; onClick: () => void }
}

export function EmptyState({ icon: Icon, title, subtitle, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
      <div className="size-12 rounded-full bg-[#252525] border border-[#3a3a3a] flex items-center justify-center">
        <Icon size={20} className="text-[#606060]" />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#ffffff]">{title}</p>
        <p className="text-xs text-[#606060] mt-1 max-w-[240px]">{subtitle}</p>
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="cursor-pointer text-xs font-semibold px-4 py-2 rounded-lg border border-[rgba(120,82,238,0.3)] bg-[rgba(120,82,238,0.08)] text-[#a882ff] hover:bg-[rgba(120,82,238,0.15)] hover:border-[rgba(120,82,238,0.5)] transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
