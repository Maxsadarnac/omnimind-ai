// Collapsible file tree with extension-based syntax colors
"use client"

import { useState } from "react"
import { ChevronRight } from "lucide-react"

interface FileTreeNode { name: string; type: "dir" | "file"; ext?: string; children?: FileTreeNode[] }

const EXT_COLOR: Record<string, string> = {
  ts: "#5a8fcc", tsx: "#7852ee", css: "#b05fa0", json: "#c4a84f",
  md: "#a0a0a0", js: "#c4a84f", jsx: "#61dafb",
}

const STATIC_TREE: FileTreeNode[] = [
  { name: "app", type: "dir", children: [
    { name: "api", type: "dir", children: [
      { name: "chat", type: "dir", children: [{ name: "route.ts", type: "file", ext: "ts" }] },
      { name: "context", type: "dir", children: [{ name: "route.ts", type: "file", ext: "ts" }] },
    ]},
    { name: "layout.tsx", type: "file", ext: "tsx" },
    { name: "page.tsx",   type: "file", ext: "tsx" },
    { name: "globals.css", type: "file", ext: "css" },
  ]},
  { name: "components", type: "dir", children: [
    { name: "layout", type: "dir", children: [
      { name: "Sidebar.tsx", type: "file", ext: "tsx" },
      { name: "Topbar.tsx",  type: "file", ext: "tsx" },
    ]},
    { name: "ui", type: "dir", children: [
      { name: "Badge.tsx", type: "file", ext: "tsx" },
      { name: "Card.tsx",  type: "file", ext: "tsx" },
    ]},
  ]},
  { name: "lib", type: "dir", children: [
    { name: "context-engine.ts", type: "file", ext: "ts" },
    { name: "types.ts",          type: "file", ext: "ts" },
    { name: "storage.ts",        type: "file", ext: "ts" },
  ]},
]

function TreeItem({ node, depth = 0 }: { node: FileTreeNode; depth?: number }) {
  const [open, setOpen] = useState(depth === 0)
  const color = node.ext ? (EXT_COLOR[node.ext] ?? "#a0a0a0") : "#c47f3a"

  return (
    <div>
      <button
        className="cursor-pointer w-full flex items-center gap-1.5 py-[3px] rounded hover:bg-[#252525] transition-colors text-left group"
        style={{ paddingLeft: `${depth * 14 + 4}px` }}
        onClick={() => node.type === "dir" && setOpen(!open)}
      >
        {node.type === "dir" ? (
          <ChevronRight size={10} className={`text-[#606060] transition-transform duration-150 flex-shrink-0 ${open ? "rotate-90" : ""}`} />
        ) : (
          <span className="w-[10px] flex-shrink-0" />
        )}

        {node.type === "dir" ? (
          <span className="text-[10px]">📁</span>
        ) : (
          <span
            className="text-[9px] font-bold font-mono px-1 py-px rounded leading-none flex-shrink-0"
            style={{ color, backgroundColor: `${color}18` }}
          >
            {node.ext?.toUpperCase()}
          </span>
        )}

        <span
          className={`text-[11px] font-mono truncate ${node.type === "dir" ? "text-[#dadada] font-medium" : "text-[#a0a0a0] group-hover:text-[#dadada]"}`}
          style={node.type === "file" ? { color } : undefined}
        >
          {node.name}
        </span>
      </button>
      {node.type === "dir" && open && node.children?.map((child) => (
        <TreeItem key={child.name} node={child} depth={depth + 1} />
      ))}
    </div>
  )
}

interface DirectorySnapshotProps {
  snapshot?: FileTreeNode[]
}

export function DirectorySnapshot({ snapshot }: DirectorySnapshotProps) {
  const tree = snapshot ?? STATIC_TREE

  return (
    <div className="relative rounded-lg border border-[#2e2e2e] bg-[#1e1e1e] p-4 flex flex-col hover:border-[#3a3a3a] transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="size-6 rounded-md flex items-center justify-center" style={{ backgroundColor: "#c4a84f18", border: "1px solid #c4a84f28" }}>
            <span className="text-[10px]" style={{ color: "#c4a84f" }}>📂</span>
          </div>
          <span className="text-sm font-semibold text-[#ffffff]">Directory Snapshot</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded" style={{ color: "#c4a84f", backgroundColor: "#c4a84f15" }}>src</span>
      </div>

      <div className="font-mono overflow-auto max-h-52">
        {tree.map((node) => <TreeItem key={node.name} node={node} />)}
      </div>
    </div>
  )
}
