
export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "GEMINI_API_KEY is missing from .env.local" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const reportText =
      typeof body.reportText === "string"
        ? body.reportText.trim()
        : "";

    if (!reportText) {
      return Response.json(
        { error: "Please enter sample report text." },
        { status: 400 }
      );
    }

    if (reportText.length > 12000) {
      return Response.json(
        { error: "Report text must be under 12,000 characters." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text:
                    "Explain this fictional medical report in simple language. " +
                    "Explain medical terms, summarize only the observations stated, " +
                    "and suggest questions to ask a qualified clinician. " +
                    "Do not diagnose or prescribe medicines. State that this is " +
                    "informational, not medical advice.\n\nREPORT:\n" +
                    reportText
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 800
          }
        }),
        signal: AbortSignal.timeout(30000)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return Response.json(
        { error: "AI request failed. Check your API key and model access." },
        { status: 502 }
      );
    }

    const summary = data.candidates?.[0]?.content?.parts
      ?.map((part: { text?: string }) => part.text || "")
      .join("\n")
      .trim();

    if (!summary) {
      return Response.json(
        { error: "The AI returned no explanation." },
        { status: 502 }
      );
    }

    return Response.json({ summary });
  } catch (error) {
    console.error("AI report request failed:", error);
    return Response.json(
      { error: "Unable to process the report. Please try again." },
      { status: 500 }
    );
  }
}
