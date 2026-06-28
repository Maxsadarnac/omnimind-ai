"use client"

import { useState } from "react"
import { Upload, Check } from "lucide-react"
import { useToast } from "@/lib/toast-context"

const ACCEPTED = ".md · .json · .txt · .cursorrules · .claudecode"

export function FileDropZone() {
  const showToast = useToast()
  const [dragging, setDragging] = useState(false)
  const [files, setFiles] = useState<string[]>([])

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragging(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const dropped = Array.from(e.dataTransfer.files).map((f) => f.name)
    if (dropped.length === 0) return
    setFiles((prev) => [...new Set([...prev, ...dropped])])
    showToast("File parsed — context extracted")
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="rounded-lg p-5 transition-all"
      style={{
        border: dragging
          ? "1.5px dashed rgba(120,82,238,0.6)"
          : "1.5px dashed #3a3a3a",
        backgroundColor: dragging ? "rgba(120,82,238,0.04)" : "#1e1e1e",
      }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className="size-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#252525] border border-[#3a3a3a] mt-0.5">
          <Upload size={14} className="text-[#606060]" />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#ffffff] leading-tight">Import Context Files</p>
          <p className="text-[11px] text-[#606060] mt-1 leading-relaxed">
            Drop your CLAUDE.md, .cursorrules, README, or any project file and OmniMind will extract
            and sort the context automatically.
          </p>
        </div>
      </div>

      {/* Accepted types */}
      <p className="text-[10px] text-[#4a4a4a] font-mono mb-3">{ACCEPTED}</p>

      {/* Drop area content */}
      {files.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-5 rounded-lg transition-colors"
          style={{ backgroundColor: dragging ? "rgba(120,82,238,0.06)" : "#151515" }}
        >
          <p className="text-[11px] text-[#606060]">
            {dragging ? "Release to import files" : "Drag files here to import"}
          </p>
        </div>
      ) : (
        <div className="rounded-lg bg-[#151515] px-3 py-2 space-y-1.5">
          {files.map((name) => (
            <div key={name} className="flex items-center gap-2">
              <Check size={10} className="text-[#4e9e6e] flex-shrink-0" />
              <span className="text-[11px] font-mono text-[#4e9e6e]">{name}</span>
            </div>
          ))}
          {dragging && (
            <p className="text-[10px] text-[#a882ff] pt-1">Drop to add more…</p>
          )}
        </div>
      )}
    </div>
  )
}
