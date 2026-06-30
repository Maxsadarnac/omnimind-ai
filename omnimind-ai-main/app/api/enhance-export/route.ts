import { NextResponse } from "next/server"
import { getGeminiModel, isGeminiConfigured } from "@/lib/gemini"

function buildPrompt(toolName: string, schema: unknown): string {
  return `You are an expert at writing AI context prompts for developer tools. Given this project schema, write an optimized context block for ${toolName}. For Claude Code write a structured CLAUDE.md format with clear H2 sections. For ChatGPT write a dense system prompt paragraph that front-loads the most critical context. For Grok write a concise context block under 200 words. For Cursor write valid .cursorrules INI format. Return only the formatted context block, no explanation, no markdown wrapper.

Project schema:
${JSON.stringify(schema, null, 2)}`
}

export async function POST(req: Request) {
  if (!isGeminiConfigured()) {
    return NextResponse.json({ error: "GEMINI_API_KEY is not configured" }, { status: 500 })
  }

  try {
    const { schema, toolName } = await req.json()
    const model = getGeminiModel()
    const result = await model.generateContent(buildPrompt(toolName ?? "this tool", schema))
    return NextResponse.json({ content: result.response.text().trim() })
  } catch (err) {
    console.error("[enhance-export]", err)
    return NextResponse.json({ error: "Failed to enhance export" }, { status: 500 })
  }
}
