"use client";

export default function ChartWidget() {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      shadow-xl
      p-6
      "
    >
      <h2
  className="
  text-2xl
  font-bold
  mb-6
  text-slate-800
  "
>
        Revenue Analytics
      </h2>

      <div className="space-y-4">
        <div className="h-4 bg-violet-500 rounded-full w-[90%]" />
        <div className="h-4 bg-cyan-500 rounded-full w-[70%]" />
        <div className="h-4 bg-pink-500 rounded-full w-[50%]" />
        <div className="h-4 bg-emerald-500 rounded-full w-[80%]" />
      </div>
    </div>
  );
}