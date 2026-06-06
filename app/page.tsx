import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import FloatingBlobs from "@/components/landing/FloatingBlobs";
import PromptBox from "@/components/landing/PromptBox";
import SuggestionChips from "@/components/landing/SuggestionChips";

export default function Home() {
  return (
    <main
  className="
  min-h-screen
  overflow-hidden
  bg-gradient-to-br
  from-slate-50
  via-cyan-50
  to-violet-50
  "
>
      <FloatingBlobs />

      <div className="px-6 py-6">
        <Navbar />

        <Hero />

        <PromptBox />

        <SuggestionChips />
      </div>
    </main>
  );
}