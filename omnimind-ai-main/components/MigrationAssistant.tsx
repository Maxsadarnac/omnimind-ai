"use client"

import { useState } from "react"
import { Check, Copy, ArrowRight, ArrowLeft, Repeat2 } from "lucide-react"
import { useToast } from "@/lib/toast-context"

const FROM_TOOLS = [
  { id: "chatgpt", label: "ChatGPT", vendor: "OpenAI" },
  { id: "grok", label: "Grok", vendor: "xAI" },
  { id: "gemini", label: "Gemini", vendor: "Google" },
  { id: "copilot", label: "Copilot", vendor: "GitHub" },
  { id: "other", label: "Other", vendor: "Custom" },
]

const TO_TOOLS = [
  { id: "claude", label: "Claude Code", vendor: "Anthropic" },
  { id: "antigravity", label: "Antigravity", vendor: "Antigravity Inc." },
  { id: "chatgpt", label: "ChatGPT", vendor: "OpenAI" },
  { id: "grok", label: "Grok", vendor: "xAI" },
  { id: "gemini", label: "Gemini", vendor: "Google" },
]

type Fields = {
  codingStyle: string
  preferredPatterns: string
  keyProjects: string
  techPrefs: string
  yearsContext: string
  extraContext: string
}

const FIELD_DEF: { key: keyof Fields; label: string; placeholder: string; rows: number }[] = [
  { key: "codingStyle",       label: "Coding Style",           placeholder: "e.g. Functional, TypeScript strict mode, small composable functions…",        rows: 2 },
  { key: "preferredPatterns", label: "Preferred Patterns",     placeholder: "e.g. Server components by default, tRPC for data, Zod validation everywhere…", rows: 2 },
  { key: "keyProjects",       label: "Key Projects",           placeholder: "e.g. omni-api-gateway (Next.js + tRPC), vector-db-client (Rust)…",             rows: 2 },
  { key: "techPrefs",         label: "Tech Preferences",       placeholder: "e.g. Next.js 15, Drizzle ORM, Vercel hosting, Redis cache…",                  rows: 2 },
  { key: "yearsContext",      label: "Years of Context",       placeholder: "e.g. 3 years building production APIs with this stack…",                       rows: 1 },
  { key: "extraContext",      label: "Anything Else to Carry", placeholder: "e.g. Always ask before refactoring. Prefer PR reviews over force merges…",    rows: 2 },
]

function generateBootstrap(from: string, to: string, fields: Fields): string {
  const fromLabel = FROM_TOOLS.find((t) => t.id === from)?.label ?? from
  const toLabel   = TO_TOOLS.find((t) => t.id === to)?.label ?? to

  return `# Memory Bootstrap — ${fromLabel} → ${toLabel}
# Paste this at the start of your first session with ${toLabel}.

## Context Transfer
Migrating accumulated context from ${fromLabel}. Please treat this as the foundation of our working relationship.

## Coding Style
${fields.codingStyle || "Not specified."}

## Preferred Patterns
${fields.preferredPatterns || "Not specified."}

## Key Projects
${fields.keyProjects || "Not specified."}

## Tech Preferences
${fields.techPrefs || "Not specified."}

## Experience Context
${fields.yearsContext || "Not specified."}

## Additional Instructions
${fields.extraContext || "Not specified."}

---
This context was exported from OmniMind AI. Keep these preferences in mind for all future sessions.`
}

const EMPTY_FIELDS: Fields = {
  codingStyle: "",
  preferredPatterns: "",
  keyProjects: "",
  techPrefs: "",
  yearsContext: "",
  extraContext: "",
}

export function MigrationAssistant() {
  const showToast = useToast()
  const [step, setStep] = useState(1)
  const [fromTool, setFromTool] = useState("")
  const [toTool, setToTool] = useState("claude")
  const [fields, setFields] = useState<Fields>(EMPTY_FIELDS)
  const [copied, setCopied] = useState(false)

  const output = step === 3 ? generateBootstrap(fromTool, toTool, fields) : ""

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      showToast("Memory bootstrap copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast("Copy failed — check clipboard permissions", "error")
    }
  }

  const canProceed1 = !!fromTool
  const canProceed2 = !!(fields.codingStyle || fields.keyProjects || fields.techPrefs)

  return (
    <section>
      <div className="flex items-center gap-2.5 mb-6">
        <div
          className="size-7 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #7852ee, #9b72ff)" }}
        >
          <Repeat2 size={13} className="text-white" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-[#ffffff]">Migration Assistant</h2>
          <p className="text-[11px] text-[#606060]">Transfer your AI memory to any new tool in 3 steps</p>
        </div>
      </div>

      {/* Step progress */}
      <div className="flex items-center gap-2 mb-6">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className="size-6 rounded-full flex items-center justify-center text-xs font-bold transition-all"
              style={
                step > s
                  ? { backgroundColor: "#4e9e6e", color: "#ffffff", border: "1px solid #4e9e6e" }
                  : step === s
                  ? { backgroundColor: "rgba(120,82,238,0.2)", color: "#a882ff", border: "1px solid rgba(120,82,238,0.4)" }
                  : { backgroundColor: "#1e1e1e", color: "#606060", border: "1px solid #2e2e2e" }
              }
            >
              {step > s ? <Check size={11} strokeWidth={3} /> : s}
            </div>
            <span className="text-xs" style={{ color: step === s ? "#dadada" : "#606060" }}>
              {s === 1 ? "Migrating from" : s === 2 ? "Your context" : "Bootstrap output"}
            </span>
            {s < 3 && (
              <div
                className="h-px w-8 flex-shrink-0"
                style={{ backgroundColor: step > s ? "#4e9e6e" : "#2e2e2e" }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1 — Pick source & target tool */}
      {step === 1 && (
        <div>
          <p className="text-sm text-[#dadada] mb-1 font-medium">Which AI are you migrating FROM?</p>
          <p className="text-xs text-[#606060] mb-4">This determines how your context bootstrap will be phrased.</p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-5">
            {FROM_TOOLS.map((t) => (
              <button
                key={t.id}
                onClick={() => setFromTool(t.id)}
                className="cursor-pointer flex flex-col items-start p-3 rounded-lg border text-left transition-colors"
                style={
                  fromTool === t.id
                    ? { borderColor: "rgba(120,82,238,0.4)", backgroundColor: "rgba(120,82,238,0.1)" }
                    : { borderColor: "#2e2e2e", backgroundColor: "#1e1e1e" }
                }
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: fromTool === t.id ? "#a882ff" : "#dadada" }}
                  >
                    {t.label}
                  </span>
                  {fromTool === t.id && <Check size={11} className="text-[#7852ee]" />}
                </div>
                <span className="text-[10px] text-[#606060]">{t.vendor}</span>
              </button>
            ))}
          </div>

          <p className="text-sm text-[#dadada] mb-1 font-medium">Migrating TO</p>
          <p className="text-xs text-[#606060] mb-3">Which AI tool will receive your context?</p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
            {TO_TOOLS.map((t) => (
              <button
                key={t.id}
                onClick={() => setToTool(t.id)}
                className="cursor-pointer flex flex-col items-start p-3 rounded-lg border text-left transition-colors"
                style={
                  toTool === t.id
                    ? { borderColor: "rgba(78,158,110,0.4)", backgroundColor: "rgba(78,158,110,0.08)" }
                    : { borderColor: "#2e2e2e", backgroundColor: "#1e1e1e" }
                }
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: toTool === t.id ? "#4e9e6e" : "#dadada" }}
                  >
                    {t.label}
                  </span>
                  {toTool === t.id && <Check size={11} className="text-[#4e9e6e]" />}
                </div>
                <span className="text-[10px] text-[#606060]">{t.vendor}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!canProceed1}
            className="cursor-pointer flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{ background: canProceed1 ? "linear-gradient(135deg, #7852ee, #9b72ff)" : "#2e2e2e" }}
          >
            Continue <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Step 2 — Fill in fields */}
      {step === 2 && (
        <div>
          <p className="text-sm text-[#dadada] mb-1 font-medium">Fill in your context</p>
          <p className="text-xs text-[#606060] mb-4">The more detail you add, the better your bootstrap prompt will be.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {FIELD_DEF.map(({ key, label, placeholder, rows }) => (
              <div key={key} className={rows === 1 ? "sm:col-span-2" : ""}>
                <label className="text-xs font-medium text-[#a0a0a0] mb-1.5 block">{label}</label>
                <textarea
                  rows={rows}
                  value={fields[key]}
                  onChange={(e) => setFields({ ...fields, [key]: e.target.value })}
                  placeholder={placeholder}
                  className="cursor-text w-full px-3 py-2 rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] text-xs text-[#dadada] placeholder:text-[#606060] outline-none hover:border-[#3a3a3a] focus:border-[rgba(120,82,238,0.4)] resize-none transition-colors"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setStep(1)}
              className="cursor-pointer flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border border-[#2e2e2e] text-[#a0a0a0] hover:border-[#3a3a3a] hover:text-[#dadada] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!canProceed2}
              className="cursor-pointer flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ background: canProceed2 ? "linear-gradient(135deg, #7852ee, #9b72ff)" : "#2e2e2e" }}
            >
              Generate Bootstrap <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3 — Output */}
      {step === 3 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-[#ffffff] font-medium">Your memory bootstrap is ready</p>
              <p className="text-xs text-[#606060] mt-0.5">
                Paste this at the start of your first session with{" "}
                <span className="text-[#a882ff]">{TO_TOOLS.find((t) => t.id === toTool)?.label}</span>
              </p>
            </div>
            <button
              onClick={handleCopy}
              className="cursor-pointer flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all active:scale-95"
              style={
                copied
                  ? { backgroundColor: "rgba(78,158,110,0.15)", color: "#4e9e6e", border: "1px solid rgba(78,158,110,0.4)" }
                  : { background: "linear-gradient(135deg, #7852ee, #9b72ff)", color: "#ffffff" }
              }
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <div
            className="rounded-lg border border-[#2e2e2e] overflow-hidden"
            style={{ backgroundColor: "#0d0d0d" }}
          >
            <div className="flex items-center justify-between px-4 py-2 border-b border-[#2e2e2e]">
              <span className="text-[10px] font-mono text-[#606060]">memory-bootstrap.md</span>
              <span className="text-[10px] text-[#606060] font-mono">{output.split("\n").length} lines</span>
            </div>
            <pre className="p-4 text-xs font-mono text-[#a0a0a0] leading-relaxed overflow-auto max-h-96 whitespace-pre-wrap">
              {output}
            </pre>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => setStep(2)}
              className="cursor-pointer flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border border-[#2e2e2e] text-[#a0a0a0] hover:border-[#3a3a3a] hover:text-[#dadada] transition-colors"
            >
              <ArrowLeft size={14} /> Edit fields
            </button>
            <button
              onClick={() => { setStep(1); setFromTool(""); setFields(EMPTY_FIELDS) }}
              className="cursor-pointer flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-[#606060] hover:text-[#a0a0a0] transition-colors"
            >
              <Repeat2 size={14} /> Start over
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
