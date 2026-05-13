import Link from "next/link";

const cards = [
  { href: "/play", title: "Color Recall", desc: "Remember a toon detail and rebuild its color. 5 rounds, 50 points." },
  { href: "/practice", title: "Tune Practice", desc: "See the target color and practice matching it with live HSB feedback." },
  { href: "/flashcards", title: "3-Second Flashcards", desc: "See the original color for 3 seconds, hide it, then match once." },
];

export default function ModeCards() {
  return (
    <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
      {cards.map((card) => (
        <article key={card.href} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
          <h3 className="text-lg font-semibold">{card.title}</h3>
          <p className="mt-2 text-sm text-zinc-400">{card.desc}</p>
          <Link href={card.href} className="mt-4 inline-block rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-zinc-950">
            Start
          </Link>
        </article>
      ))}
    </section>
  );
}
