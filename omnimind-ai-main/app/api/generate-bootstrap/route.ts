import { NextResponse } from "next/server"
import { getGeminiModel, isGeminiConfigured } from "@/lib/gemini"

function buildPrompt(form: Record<string, unknown>): string {
  const sourceTool = form.sourceTool ?? form.source ?? "their previous tool"
  const targetTool = form.targetTool ?? form.target ?? "their new tool"
  return `You are helping a developer transfer their AI context from ${sourceTool} to ${targetTool}. Based on their input about their coding style, preferred patterns, key projects, and tech preferences, generate a ready-to-paste context bootstrap prompt they can use on day one with their new tool. Make it specific, developer-focused, and under 300 words. Write it as if the developer is introducing themselves and their work style to the new AI tool for the first time.

Developer input:
${JSON.stringify(form, null, 2)}`
}

export async function POST(req: Request) {
  if (!isGeminiConfigured()) {
    return NextResponse.json({ error: "GEMINI_API_KEY is not configured" }, { status: 500 })
  }

  try {
    const form = await req.json()
    const model = getGeminiModel()
    const result = await model.generateContent(buildPrompt(form))
    return NextResponse.json({ content: result.response.text().trim() })
  } catch (err) {
    console.error("[generate-bootstrap]", err)
    return NextResponse.json({ error: "Failed to generate bootstrap" }, { status: 500 })
  }
}
