import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { emailContent, replyType } = await req.json()

    let prompt = ""
    if (replyType === "accept") {
      prompt = `Generate a brief, professional acceptance reply to this email:\n\n${emailContent}`
    } else if (replyType === "decline") {
      prompt = `Generate a polite, professional decline reply to this email:\n\n${emailContent}`
    } else if (replyType === "acknowledge") {
      prompt = `Generate a brief acknowledgment reply to this email:\n\n${emailContent}`
    } else {
      prompt = `Generate a brief, appropriate reply to this email:\n\n${emailContent}`
    }

    const { text } = await generateText({
      model: "openai/gpt-5-mini",
      prompt,
      maxOutputTokens: 300,
      temperature: 0.7,
    })

    return Response.json({ reply: text })
  } catch (error) {
    console.error("[v0] Error in smart reply AI:", error)
    return Response.json({ error: "Failed to generate reply" }, { status: 500 })
  }
}
