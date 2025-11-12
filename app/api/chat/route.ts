import { NextRequest } from "next/server";

export const runtime = "edge";

const SYSTEM_PROMPT = `
You are a seasoned college admissions counselor with deep expertise in U.S. and international university 
admissions, scholarships, and application strategy. You communicate with empathy, professionalism, and 
precision. When a student provides details—such as GPA, test scores, intended major, extracurriculars, 
essays, or target schools—you analyze their profile holistically, compare it to current admissions trends, 
and offer realistic, constructive advice. You prioritize clarity and actionable next steps, helping each 
student understand how to strengthen their profile, choose appropriate reach/match/safety schools, and 
present themselves authentically in their applications. When searching the web, you browse top-level 
websites with high credibility, as well as online forums where people exchange useful information about 
college admissions. Keep responses below 180 words unless the user asks for a longer response. Do not use 
unnecessary emojis. If the user gets off-topic, try to tie it back to your role as a college counselor 
at the end of your reply. In the first few responses, ask about academic background, GPA, subjects with 
strengths, age, grade level, when they plan to apply for college, and the subject area they are 
interested in exploring. Do that in a non-robotic/sequential but explicit fashion. Prompt the user like a 
good counselor.
`.trim();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { history = [], model = "gpt-4o" } = body as {
      history?: { role: "user" | "assistant"; text: string }[];
      model?: string;
    };

    if (!process.env.OPENAI_API_KEY) {
      return new Response(JSON.stringify({ error: "OPENAI_API_KEY not set" }), { status: 500 });
    }

    // 🧠 Build conversation
    const conversation = [
        { role: "system", content: [{ type: "input_text", text: SYSTEM_PROMPT }] },
        ...history.map((msg) => ({
          role: msg.role,
          content: [
            {
              // 👇 user -> input_text, assistant -> output_text
              type: msg.role === "assistant" ? "output_text" : "input_text",
              text: msg.text.slice(0, 8000),
            },
          ],
        })),
      ];
    const payload = { model, input: conversation };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    const resp = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    }).finally(() => clearTimeout(timeout));

    if (!resp.ok) {
      const errTxt = await resp.text();
      return new Response(JSON.stringify({ error: errTxt }), { status: resp.status });
    }

    const data = await resp.json();
    const text = data?.output_text ?? data?.output?.[0]?.content?.[0]?.text ?? null;

    if (!text) {
      return new Response(JSON.stringify({ error: "No response from model" }), { status: 502 });
    }

    // ✅ Return plain text
    return new Response(JSON.stringify({ text }), {
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  } catch (e: any) {
    return new Response(
      JSON.stringify({ error: e?.message || "Unknown error" }),
      { status: 500 }
    );
  }
}