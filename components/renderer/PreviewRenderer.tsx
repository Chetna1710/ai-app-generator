"use client";

import { useAppStore } from "@/store/appStore";
import DynamicRenderer from "./DynamicRenderer";

export default function PreviewRenderer() {
  const { jsonConfig } = useAppStore();

  try {
    const parsedConfig = JSON.parse(jsonConfig);

    return (
      <div className="h-full p-8 overflow-auto">
        <div className="bg-white rounded-3xl shadow-xl p-8 min-h-full">
          <h1 className="text-4xl font-bold mb-8 text-slate-800">
            {parsedConfig.title}
          </h1>

          <DynamicRenderer config={parsedConfig} />
        </div>
      </div>
    );
  } catch {
    return (
      <div className="h-full p-8">
        <div
          className="
          bg-red-50
          border
          border-red-400
          rounded-2xl
          p-6
          "
        >
          <h2 className="text-red-600 font-bold text-xl">
            Invalid JSON
          </h2>

          <p className="text-red-500 mt-2">
            Please fix your configuration.
          </p>
        </div>
      </div>
    );
  }
}