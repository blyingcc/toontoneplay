import Link from "next/link";
import ModeCards from "@/components/ModeCards";

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="text-sm text-cyan-300">Practice-first cartoon color memory playground</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Play Toon Tone by Memory</h1>
        <p className="mt-4 max-w-2xl text-zinc-300">Choose a toon style, practice HSB color tuning, then guess classic cartoon colors from memory. Free, instant, no signup.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/play" className="min-h-11 rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-zinc-950">Play Color Recall</Link>
          <Link href="/practice" className="min-h-11 rounded-lg border border-zinc-700 px-5 py-3">Practice Color Tuning</Link>
          <Link href="/flashcards" className="min-h-11 rounded-lg border border-zinc-700 px-5 py-3">Try 3-Second Flashcards</Link>
        </div>
      </section>

      <ModeCards />

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-2xl font-semibold">How it works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-zinc-300">
          <li>Pick a toon style.</li>
          <li>Practice target colors with HSB sliders.</li>
          <li>Hide the answer and match from memory.</li>
          <li>Compare your guess with the original tone.</li>
        </ol>
      </section>
    </main>
  );
}
