import { NextResponse } from "next/server"
import { getGeminiModel, isGeminiConfigured, extractJson } from "@/lib/gemini"

const SYSTEM_PROMPT =
  "You are an expert software architect analyzing a developer's project context. Based on the project schema provided, return a JSON object with exactly these fields: tags (array of 3 to 5 short inferred tags about the project, e.g. 'API-heavy', 'Auth complexity', 'Monorepo structure', 'Real-time features', 'Database-intensive'), quality (a number 0 to 100 representing how complete and useful this context would be for an AI coding tool), insight (one sentence of specific, actionable advice for improving the context quality). Return only valid JSON, no markdown, no explanation."

export async function POST(req: Request) {
  if (!isGeminiConfigured()) {
    return NextResponse.json({ error: "GEMINI_API_KEY is not configured" }, { status: 500 })
  }

  try {
    const schema = await req.json()
    const model = getGeminiModel(SYSTEM_PROMPT)
    const result = await model.generateContent(JSON.stringify(schema))
    const text = extractJson(result.response.text())
    const parsed = JSON.parse(text)
    return NextResponse.json(parsed)
  } catch (err) {
    console.error("[analyze-context]", err)
    return NextResponse.json({ error: "Failed to analyze context" }, { status: 500 })
  }
}
