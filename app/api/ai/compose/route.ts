import { streamText } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const { prompt, tone, context } = await req.json()

    const systemPrompt = `You are an expert email writing assistant. ${
      tone === "professional"
        ? "Write in a professional, business-appropriate tone."
        : tone === "friendly"
          ? "Write in a warm, friendly tone while maintaining professionalism."
          : tone === "formal"
            ? "Write in a formal, highly professional tone."
            : tone === "casual"
              ? "Write in a casual, relaxed tone."
              : tone === "persuasive"
                ? "Write in a persuasive, compelling tone."
                : "Write in a clear, balanced tone."
    } ${context ? `Context: ${context}` : ""}`

    const result = streamText({
      model: "openai/gpt-5-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      maxOutputTokens: 1000,
      temperature: 0.7,
    })

    return result.toTextStreamResponse()
  } catch (error) {
    console.error("[v0] Error in compose AI:", error)
    return Response.json({ error: "Failed to generate email" }, { status: 500 })
  }
}
