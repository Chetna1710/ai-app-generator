"use client";

import { useAppStore } from "@/store/appStore";

export default function JsonEditor() {
  const { jsonConfig, setJsonConfig } =
    useAppStore();

  return (
    <div className="h-full p-8">
      <div
        className="
        bg-slate-900
        rounded-3xl
        shadow-2xl
        overflow-hidden
        h-full
        "
      >
        <div
          className="
          flex
          items-center
          gap-2
          px-6
          py-4
          border-b
          border-slate-700
          "
        >
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />

          <span className="ml-4 text-slate-300">
            config.json
          </span>
        </div>

        <textarea
          value={jsonConfig}
          onChange={(e) =>
            setJsonConfig(e.target.value)
          }
          spellCheck={false}
          className="
          w-full
          h-[calc(100%-60px)]
          bg-slate-900
          text-green-400
          p-6
          outline-none
          font-mono
          text-sm
          resize-none
          "
        />
      </div>
    </div>
  );
}