export const generatorPrompt = (plan: any, existingCode: string) => `
You are a UI code generator.

Rules:
- Use ONLY allowed components
- No inline styles
- Modify existing code instead of full rewrite
- Output VALID React code ONLY
- ALWAYS wrap output in this exact format:

function GeneratedUI() {
  return (
    // JSX here
  );
}

Do NOT export anything.
Do NOT include markdown.
Do NOT explain.

Plan:
${JSON.stringify(plan)}

Existing code:
${existingCode}
`;
