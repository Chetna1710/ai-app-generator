import JsonEditor from "@/components/editor/JsonEditor";
import PreviewRenderer from "@/components/renderer/PreviewRenderer";

export default function BuilderPage() {
  return (
    <main
      className="
      min-h-screen
      bg-gradient-to-br
      from-slate-100
      via-white
      to-cyan-50
      "
    >
      <div className="grid lg:grid-cols-2 h-screen">
        <JsonEditor />
        <PreviewRenderer />
      </div>
    </main>
  );
}