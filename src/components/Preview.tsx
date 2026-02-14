"use client";

import * as UI from "./ui";

export default function Preview({ code }: { code: string }) {
  if (!code) {
    return <div className="p-4">No preview</div>;
  }

  try {
    const fn = new Function(
      "UI",
      `
      ${code}
      return GeneratedUI;
    `
    );

    const GeneratedUI = fn(UI);

    if (typeof GeneratedUI !== "function") {
      throw new Error("GeneratedUI is not a function");
    }

    return (
      <div className="p-4 bg-white">
        <GeneratedUI />
      </div>
    );
  } catch (err) {
    console.error(err);
    return (
      <div className="p-4 text-red-600">
        Preview render error
      </div>
    );
  }
}
