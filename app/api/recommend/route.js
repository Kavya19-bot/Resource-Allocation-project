export async function POST(request) {
  try {
    const { communities, requests } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const prompt = `
You are an AI assistant for EquiResource, a public resource allocation platform.

Analyze the following communities and resource requests.

Communities:
${JSON.stringify(communities, null, 2)}

Requests:
${JSON.stringify(requests, null, 2)}

Provide practical recommendations for fair resource allocation.
Consider population, urgency, accessibility, and community needs.
Explain your recommendations clearly.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          model: "gemini-3.5-flash-lite",
          input: prompt,
          store: false,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || "Gemini API request failed." },
        { status: response.status }
      );
    }

    const recommendations = (data.steps || [])
      .filter((step) => step.type === "model_output")
      .flatMap((step) => step.content || [])
      .filter((item) => item.type === "text")
      .map((item) => item.text)
      .join("\n");

    return Response.json({ recommendations });

  } catch (error) {
    return Response.json(
      { error: error.message || "Something went wrong." },
      { status: 500 }
    );
  }
}