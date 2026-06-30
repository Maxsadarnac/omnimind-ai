import { NextResponse } from "next/server"
import { getGeminiModel, isGeminiConfigured, extractJson } from "@/lib/gemini"

const PROMPT =
  "Given this project schema, generate 4 realistic context capture events that a Chrome extension might have captured from AI conversations about this project. Return a JSON array with objects containing: icon (single emoji), color (one of: green, amber, blue, violet), text (one short capture description under 10 words), time (a relative time string like '2m ago'). Return only valid JSON."

export async function POST(req: Request) {
  if (!isGeminiConfigured()) {
    return NextResponse.json({ error: "GEMINI_API_KEY is not configured" }, { status: 500 })
  }

  try {
    const schema = await req.json()
    const model = getGeminiModel()
    const result = await model.generateContent(`${PROMPT}\n\nProject schema:\n${JSON.stringify(schema)}`)
    const events = JSON.parse(extractJson(result.response.text()))
    return NextResponse.json({ events })
  } catch (err) {
    console.error("[simulate-feed]", err)
    return NextResponse.json({ error: "Failed to simulate feed" }, { status: 500 })
  }
}
