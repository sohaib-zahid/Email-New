import { generateObject } from "ai"
import { z } from "zod"

const analysisSchema = z.object({
  sentiment: z.enum(["positive", "neutral", "negative", "urgent"]),
  tone: z.string(),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  actionItems: z.array(z.string()),
  keyPoints: z.array(z.string()),
  suggestedResponse: z.string(),
})

export async function POST(req: Request) {
  try {
    const { emailContent } = await req.json()

    const { object } = await generateObject({
      model: "openai/gpt-5-mini",
      schema: analysisSchema,
      prompt: `Analyze this email and extract sentiment, tone, priority level, action items, and key points:\n\n${emailContent}`,
    })

    return Response.json(object)
  } catch (error) {
    console.error("[v0] Error in analyze AI:", error)
    return Response.json({ error: "Failed to analyze email" }, { status: 500 })
  }
}
