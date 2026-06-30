import { GoogleGenerativeAI } from "@google/generative-ai"

/**
 * Single configured Gemini client for the whole app.
 * The API key is read only from process.env.GEMINI_API_KEY — never hardcode it.
 * All Gemini calls must go through this module (see `getGeminiModel`).
 */

const apiKey = process.env.GEMINI_API_KEY

if (!apiKey) {
  console.warn("[gemini] GEMINI_API_KEY is not set — AI routes will fail until it is configured in .env.local")
}

const genAI = new GoogleGenerativeAI(apiKey ?? "")

const DEFAULT_MODEL = "gemini-2.0-flash"

export function getGeminiModel(systemInstruction?: string) {
  return genAI.getGenerativeModel({
    model: DEFAULT_MODEL,
    ...(systemInstruction ? { systemInstruction } : {}),
  })
}

/** True when a key is configured; routes use this to short-circuit with a clean error. */
export function isGeminiConfigured(): boolean {
  return Boolean(apiKey)
}

/** Strip ```json fences / stray prose so JSON.parse succeeds on model output. */
export function extractJson(raw: string): string {
  let s = raw.trim()
  s = s.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim()
  return s
}
