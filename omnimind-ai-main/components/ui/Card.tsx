// Primitive card container with optional violet left accent border
import type { ReactNode } from "react"

interface CardProps {
  accent?: boolean
  className?: string
  children: ReactNode
}

export function Card({ accent = false, className = "", children }: CardProps) {
  return (
    <div
      className={`relative rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] hover:border-[#3a3a3a] transition-colors ${accent ? "pl-1" : ""} ${className}`}
    >
      {accent && (
        <span className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#7852ee]" />
      )}
      {children}
    </div>
  )
}
