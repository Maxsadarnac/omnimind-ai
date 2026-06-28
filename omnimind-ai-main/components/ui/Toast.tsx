// Standalone toast renderer — reads from useToast context, fixed bottom-right
"use client"

import { Check, AlertCircle, AlertTriangle } from "lucide-react"
import { useToast, type ToastVariant } from "@/hooks/useToast"

const VARIANT_STYLES: Record<ToastVariant, { border: string; color: string; Icon: React.ElementType }> = {
  success: { border: "#4e9e6e", color: "#4e9e6e", Icon: Check },
  warning: { border: "#c47f3a", color: "#c47f3a", Icon: AlertTriangle },
  error:   { border: "#b05050", color: "#b05050", Icon: AlertCircle },
}

export function Toast() {
  const { toasts } = useToast()

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col-reverse gap-2 pointer-events-none">
      {toasts.map((t) => {
        const { border, color, Icon } = VARIANT_STYLES[t.variant]
        return (
          <div
            key={t.id}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-sm font-medium pointer-events-auto animate-in slide-in-from-bottom-2 fade-in duration-200"
            style={{
              backgroundColor: "#1e1e1e",
              borderColor: border,
              color,
              boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
            }}
          >
            <Icon size={14} />
            {t.message}
          </div>
        )
      })}
    </div>
  )
}
