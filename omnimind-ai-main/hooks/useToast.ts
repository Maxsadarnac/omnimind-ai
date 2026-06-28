// Toast queue with auto-dismiss and variant support — hook + context pattern
"use client"

import { createContext, useContext, useState, useCallback, type ReactNode, createElement } from "react"
import { Check, AlertCircle, AlertTriangle } from "lucide-react"

export type ToastVariant = "success" | "warning" | "error"

export interface ToastItem {
  id: number
  message: string
  variant: ToastVariant
}

interface ToastCtx {
  toast: (message: string, variant?: ToastVariant) => void
  toasts: ToastItem[]
}

const Ctx = createContext<ToastCtx>({ toast: () => {}, toasts: [] })

const VARIANT_STYLES: Record<ToastVariant, { border: string; color: string; Icon: React.ElementType }> = {
  success: { border: "#4e9e6e", color: "#4e9e6e", Icon: Check },
  warning: { border: "#c47f3a", color: "#c47f3a", Icon: AlertTriangle },
  error:   { border: "#b05050", color: "#b05050", Icon: AlertCircle },
}

function ToastRenderer({ toasts }: { toasts: ToastItem[] }) {
  return createElement(
    "div",
    { className: "fixed bottom-5 right-5 z-[9999] flex flex-col-reverse gap-2 pointer-events-none" },
    ...toasts.map((t) => {
      const { border, color, Icon } = VARIANT_STYLES[t.variant]
      return createElement(
        "div",
        {
          key: t.id,
          className: "flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-sm font-medium pointer-events-auto animate-in slide-in-from-bottom-2 fade-in duration-200",
          style: { backgroundColor: "#1e1e1e", borderColor: border, color, boxShadow: "0 8px 32px rgba(0,0,0,0.5)" },
        },
        createElement(Icon, { size: 14 }),
        t.message
      )
    })
  )
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const toast = useCallback((message: string, variant: ToastVariant = "success") => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, variant }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 2200)
  }, [])

  return createElement(
    Ctx.Provider,
    { value: { toast, toasts } },
    children,
    createElement(ToastRenderer, { toasts })
  )
}

export function useToast(): ToastCtx {
  return useContext(Ctx)
}
