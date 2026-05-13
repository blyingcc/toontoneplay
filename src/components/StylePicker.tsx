"use client";
import { StyleItem } from "@/lib/types";

interface Props {
  styles: StyleItem[];
  activeStyle: string;
  onChange: (styleId: string) => void;
}

export default function StylePicker({ styles, activeStyle, onChange }: Props) {
  return (
    <section className="border-y border-zinc-800/70 bg-zinc-950/70">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <p className="mb-2 text-xs text-zinc-400">Choose a toon style for this session:</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {styles.filter(s=>s.enabled).map((style) => (
            <button
              key={style.id}
              onClick={() => onChange(style.id)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm transition ${
                activeStyle === style.id
                  ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                  : "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500"
              }`}
            >
              {style.name}
              {style.id === "random-mix" ? " (Default)" : ""}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-zinc-500">This style will be used in Recall, Practice, and Flashcards.</p>
      </div>
    </section>
  );
}
