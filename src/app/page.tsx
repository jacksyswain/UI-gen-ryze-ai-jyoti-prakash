"use client";

import { useState } from "react";
import ChatPanel from "@/components/ChatPanel";
import CodePanel from "@/components/CodePanel";
import Preview from "@/components/Preview";

type Version = {
  plan: any;
  code: string;
  explanation: string;
};

export default function Home() {
  const [versions, setVersions] = useState<Version[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const activeVersion =
    activeIndex >= 0 ? versions[activeIndex] : null;

  return (
    <div className="grid grid-cols-3 h-screen">

      {/* LEFT PANEL — CHAT */}
      <div className="border-r overflow-auto">
        <ChatPanel
          versions={versions}
          setVersions={(newVersions: Version[]) => {
            setVersions(newVersions);
            setActiveIndex(newVersions.length - 1);
          }}
        />

        {/* Version Controls */}
        {versions.length > 0 && (
          <div className="p-4 border-t">
            <div className="text-sm font-semibold mb-2">
              Versions
            </div>
            <div className="flex gap-2 flex-wrap">
              {versions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`px-3 py-1 rounded border text-sm ${
                    index === activeIndex
                      ? "bg-black text-white"
                      : "bg-white"
                  }`}
                >
                  V{index + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CENTER PANEL — CODE */}
      <div className="border-r overflow-auto">
        <CodePanel code={activeVersion?.code || ""} />
      </div>

      {/* RIGHT PANEL — LIVE PREVIEW */}
      <div className="overflow-auto bg-gray-50">
        <Preview code={activeVersion?.code || ""} />
      </div>
    </div>
  );
}
