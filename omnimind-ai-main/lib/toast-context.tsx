"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { Check, AlertCircle, Info } from "lucide-react"

type ToastType = "success" | "error" | "info"
type Toast = { id: number; message: string; type: ToastType }
type ShowToast = (message: string, type?: ToastType) => void

const Ctx = createContext<ShowToast>(() => {})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 2500)
  }, [])

  const ICON = { success: Check, error: AlertCircle, info: Info }
  const COLORS = {
    success: { border: "#4e9e6e", text: "#4e9e6e" },
    error:   { border: "#b05050", text: "#b05050" },
    info:    { border: "#3a3a3a", text: "#a0a0a0" },
  }

  return (
    <Ctx.Provider value={showToast}>
      {children}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col-reverse gap-2 pointer-events-none">
        {toasts.map((toast) => {
          const Icon = ICON[toast.type]
          const c = COLORS[toast.type]
          return (
            <div
              key={toast.id}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-sm font-medium pointer-events-auto animate-in slide-in-from-bottom-2 fade-in duration-200"
              style={{
                backgroundColor: "#1e1e1e",
                borderColor: c.border,
                color: c.text,
                boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
              }}
            >
              <Icon size={14} />
              {toast.message}
            </div>
          )
        })}
      </div>
    </Ctx.Provider>
  )
}

export const useToast = () => useContext(Ctx)
