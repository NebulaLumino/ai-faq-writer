import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { topic, category, audience } = await req.json();
    if (!topic?.trim()) {
      return NextResponse.json({ error: "Topic is required." }, { status: 400 });
    }

    const prompt = `You are a technical content writer specializing in knowledge bases and help centers. Generate a comprehensive FAQ article for:

Topic: ${topic}
Category: ${category || "Product"}
Target Audience: ${audience || "General users"}

Generate:
1. 8-12 FAQ entries with natural questions (how, what, why, when format)
2. Clear, actionable answers (3-5 sentences each)
3. Step-by-step instructions where relevant
4. Related articles section (5 article titles)
5. SEO keywords to include

Format as a structured knowledge base article with:
- An introductory overview
- Clearly numbered Q&A sections
- Use headers, bullet points, and bold text for readability
- Include "jump to" anchors for each Q

Write in a helpful, professional tone. Avoid jargon unless appropriate.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.65,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed. Check API key." }, { status: 500 });
  }
}