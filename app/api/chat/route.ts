import { NextResponse } from "next/server"

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

// Groq retires models regularly, so the model can be changed without a code change.
// Current list: https://console.groq.com/docs/models
const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b"

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    // Validate messages
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid messages format. Messages must be a non-empty array." },
        { status: 400 },
      )
    }

    // Validate each message has role and content
    for (const message of messages) {
      if (!message.role || !message.content || typeof message.content !== "string") {
        return NextResponse.json({ error: "Each message must have a role and content string." }, { status: 400 })
      }
    }

    // GROQ API endpoint
    const url = "https://api.groq.com/openai/v1/chat/completions"

    // Get API key from environment variable
    const apiKey = process.env.GROQ_API_KEY

    if (!apiKey) {
      console.error("GROQ API key not configured")
      return NextResponse.json({ error: "GROQ API key not configured" }, { status: 500 })
    }

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: messages,
        temperature: 0.7,
        max_completion_tokens: 4096,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Error from GROQ API:", errorText)
      return NextResponse.json({ error: "The AI service returned an error" }, { status: 502 })
    }

    const data = await response.json()

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error("Unexpected response format from GROQ API:", data)
      return NextResponse.json({ error: "Unexpected response format from GROQ API" }, { status: 500 })
    }

    return NextResponse.json({
      content: data.choices[0].message.content,
    })
  } catch (error) {
    console.error("Error in chat API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
