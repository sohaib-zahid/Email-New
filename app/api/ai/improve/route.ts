import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { text, action } = await req.json()

    let prompt = ""
    if (action === "improve") {
      prompt = `Improve the following email by making it clearer, more concise, and more professional:\n\n${text}`
    } else if (action === "rephrase") {
      prompt = `Rephrase the following email while maintaining the same meaning:\n\n${text}`
    } else if (action === "grammar") {
      prompt = `Fix any grammar, spelling, and punctuation errors in the following email:\n\n${text}`
    } else if (action === "shorten") {
      prompt = `Make the following email more concise while preserving key information:\n\n${text}`
    } else if (action === "expand") {
      prompt = `Expand the following email with more detail and context:\n\n${text}`
    }

    const { text: result } = await generateText({
      model: "openai/gpt-5-mini",
      prompt,
      maxOutputTokens: 1500,
      temperature: 0.5,
    })

    return Response.json({ text: result })
  } catch (error) {
    console.error("[v0] Error in improve AI:", error)
    return Response.json({ error: "Failed to improve text" }, { status: 500 })
  }
}
