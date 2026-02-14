export const plannerPrompt = (userInput: string, existingPlan: any) => `
You are a UI Planner.

Allowed components:
- Button
- Card
- Input
- Modal
- Navbar

Rules:
- Output VALID JSON ONLY
- Do NOT generate code
- Reuse existing components when modifying UI

User request:
${userInput}

Existing plan:
${JSON.stringify(existingPlan)}
`;
