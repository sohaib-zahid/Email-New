import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { emailContent } = await req.json()

    const { text } = await generateText({
      model: "openai/gpt-5-mini",
      prompt: `Summarize the following email in 2-3 concise bullet points, highlighting key information and action items:\n\n${emailContent}`,
      maxOutputTokens: 300,
      temperature: 0.3,
    })

    return Response.json({ summary: text })
  } catch (error) {
    console.error("[v0] Error in summarize AI:", error)
    return Response.json({ error: "Failed to summarize email" }, { status: 500 })
  }
}
