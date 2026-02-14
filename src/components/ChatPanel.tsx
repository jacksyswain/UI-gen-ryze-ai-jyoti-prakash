"use client";
import { useState } from "react";

export default function ChatPanel({ versions, setVersions }: any) {
  const [input, setInput] = useState("");

  async function handleGenerate() {
    const res = await fetch("/api/agent", {
      method: "POST",
      body: JSON.stringify({
        input,
        plan: versions.at(-1)?.plan,
        code: versions.at(-1)?.code,
      }),
    });

    const data = await res.json();
    setVersions([...versions, data]);
  }

  return (
    <div className="p-4 border-r">
      <textarea
        className="border w-full p-2 mb-2"
        rows={6}
        placeholder="Describe your UI..."
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        onClick={handleGenerate}
        className="px-4 py-2 bg-black text-white rounded"
      >
        Generate UI
      </button>
    </div>
  );
}
