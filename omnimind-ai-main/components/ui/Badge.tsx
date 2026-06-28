// Primitive badge/chip component with variant-mapped colors from THEME
"use client"

import { THEME } from "@/lib/constants"

export interface BadgeProps {
  label: string
  variant: "success" | "warning" | "error" | "violet" | "muted"
  size?: "sm" | "md"
  dot?: boolean
}

const VARIANT_COLORS: Record<BadgeProps["variant"], { text: string; bg: string; border: string; dot: string }> = {
  success: { text: THEME.success, bg: `${THEME.success}14`,  border: `${THEME.success}30`,  dot: THEME.success },
  warning: { text: THEME.warning, bg: `${THEME.warning}14`,  border: `${THEME.warning}30`,  dot: THEME.warning },
  error:   { text: THEME.error,   bg: `${THEME.error}14`,    border: `${THEME.error}30`,    dot: THEME.error },
  violet:  { text: THEME.accentHover, bg: THEME.accentTint,  border: THEME.accentBorder,    dot: THEME.accent },
  muted:   { text: THEME.fgMuted, bg: `${THEME.fgMuted}0d`,  border: `${THEME.fgMuted}20`,  dot: THEME.fgDim },
}

const SIZE_CLASSES: Record<NonNullable<BadgeProps["size"]>, string> = {
  sm: "text-[10px] px-1.5 py-0.5",
  md: "text-xs px-2 py-1",
}

export function Badge({ label, variant, size = "sm", dot = false }: BadgeProps) {
  const colors = VARIANT_COLORS[variant]
  const sizeClass = SIZE_CLASSES[size]

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold rounded border leading-none ${sizeClass}`}
      style={{ color: colors.text, backgroundColor: colors.bg, borderColor: colors.border }}
    >
      {dot && (
        <span
          className="size-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: colors.dot }}
        />
      )}
      {label}
    </span>
  )
}
