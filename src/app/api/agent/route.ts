import OpenAI from "openai";

import { plannerPrompt } from "@/lib/planner";
import { generatorPrompt } from "@/lib/generator";
import { explainerPrompt } from "@/lib/explainer";
import { validateCode } from "@/lib/validator";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { input, plan, code } = await req.json();

    // 1️⃣ Planner
    const plannerResult = await callLLM(plannerPrompt(input, plan));
    const newPlan = JSON.parse(plannerResult);

    // 2️⃣ Generator
    const generatedCode = await callLLM(
      generatorPrompt(newPlan, code || "")
    );

    validateCode(generatedCode);

    // 3️⃣ Explainer
    const explanation = await callLLM(explainerPrompt(newPlan));

    return Response.json({
      plan: newPlan,
      code: generatedCode,
      explanation,
    });
  } catch (error: any) {
    return Response.json(
      { error: error.message || "Agent failed" },
      { status: 500 }
    );
  }
}

// ✅ REAL LLM CALL (Deterministic)
async function callLLM(prompt: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini", // fast, cheap, reliable
    temperature: 0,       // 🔥 REQUIRED for determinism
    messages: [
      {
        role: "system",
        content:
          "You are a deterministic UI agent. Follow all rules strictly. Do not add extra text.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response.choices[0]?.message?.content?.trim() || "";
}
