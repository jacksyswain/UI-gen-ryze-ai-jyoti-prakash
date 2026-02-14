const ALLOWED = ["Button", "Card", "Input", "Modal", "Navbar"];

export function validateCode(code: string) {
  if (code.includes("<div") || code.includes("style=")) {
    throw new Error("Disallowed HTML or inline styles detected");
  }

  const matches = code.match(/<([A-Z][A-Za-z]*)/g) || [];
  for (const match of matches) {
    const name = match.replace("<", "");
    if (!ALLOWED.includes(name)) {
      throw new Error(`Unauthorized component: ${name}`);
    }
  }
}
