"use client";

import { useEffect, useMemo, useState } from "react";
import { Mode, PromptItem, StyleItem } from "@/lib/types";
import { hsbToCss, pickPrompts, scoreColor, styleNameMap } from "@/lib/game";

type Result = { score: number; hErr: number; sErr: number; bErr: number; largest: string; question: string; targetPart: string };

export default function GameClient({ mode, prompts, styles }: { mode: Mode; prompts: PromptItem[]; styles: StyleItem[] }) {
  const [activeStyle, setActiveStyle] = useState<string>("random-mix");
  const [round, setRound] = useState(0);
  const [deck, setDeck] = useState<PromptItem[]>([]);
  const [h, setH] = useState(180);
  const [s, setS] = useState(60);
  const [b, setB] = useState(60);
  const [result, setResult] = useState<Result | null>(null);
  const [history, setHistory] = useState<Result[]>([]);
  const [showTarget, setShowTarget] = useState(mode === "practice");
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const saved = localStorage.getItem("ttp.lastStyle") || "random-mix";
    setActiveStyle(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("ttp.lastStyle", activeStyle);
    const picked = pickPrompts(prompts, activeStyle, mode === "recall" ? 5 : 1);
    setDeck(picked);
    setRound(0);
    setHistory([]);
    setResult(null);
    setShowTarget(mode === "practice");
    setCountdown(3);
  }, [activeStyle, mode, prompts]);

  const current = deck[round];

  useEffect(() => {
    if (mode !== "flashcard" || !current) return;
    setShowTarget(true);
    setCountdown(3);
    const ticks = [2, 1, 0];
    const timers = ticks.map((v, i) => setTimeout(() => setCountdown(v), (i + 1) * 1000));
    const hide = setTimeout(() => setShowTarget(false), 3200);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(hide);
    };
  }, [round, mode, current]);

  const total = useMemo(() => history.reduce((acc, cur) => acc + cur.score, 0), [history]);

  function submit() {
    if (!current) return;
    const scored = scoreColor({ h, s, b }, current.targetColor);
    const item: Result = { ...scored, question: current.question, targetPart: current.targetPart };
    setResult(item);
    setHistory((prev) => [...prev, item]);
  }

  function nextRound() {
    setResult(null);
    setH(180); setS(60); setB(60);
    if (mode === "recall" && round < 4) {
      setRound((r) => r + 1);
    } else {
      setRound(0);
      const picked = pickPrompts(prompts, activeStyle, mode === "recall" ? 5 : 1);
      setDeck(picked);
      setHistory([]);
    }
  }

  if (!current) return <div className="p-4 text-zinc-300">Loading prompts...</div>;

  const imgPath = `/images/internal_test/${current.assetId}.png`;
  const swatch = hsbToCss(h, s, b);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {styles.filter(s=>s.enabled).map((s) => (
          <button key={s.id} onClick={() => setActiveStyle(s.id)} className={`min-h-11 rounded-full border px-3 text-xs ${activeStyle===s.id?"border-cyan-400 bg-cyan-500/20":"border-zinc-700"}`}>
            {s.name}
          </button>
        ))}
      </div>

      <article className="grid gap-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-4 md:grid-cols-2 md:p-6">
        <div>
          <p className="text-xs text-zinc-400">Mode: {mode} · Style: {styleNameMap[activeStyle]}</p>
          <h2 className="mt-1 text-xl font-semibold">{current.question}</h2>
          {mode === "recall" && <p className="mt-1 text-sm text-zinc-500">Round {Math.min(round+1,5)}/5</p>}
          {mode === "flashcard" && showTarget && <p className="mt-1 text-sm text-amber-300">Memorize now: {countdown}</p>}

          <div className="relative mt-4 overflow-hidden rounded-xl border border-zinc-800">
            <img src={imgPath} alt={current.question} className="w-full" />
            {!showTarget && mode !== "practice" ? (
              <div className="absolute inset-0 bg-zinc-900/70" />
            ) : null}
            {showTarget && (
              <div className="pointer-events-none absolute border-2 border-cyan-400" style={{
                left: `${(current.targetRegion.x/1024)*100}%`, top: `${(current.targetRegion.y/1024)*100}%`, width: `${(current.targetRegion.w/1024)*100}%`, height: `${(current.targetRegion.h/1024)*100}%`
              }} />
            )}
          </div>
        </div>

        <div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="mb-4 h-20 rounded-lg border border-zinc-700" style={{ background: swatch }} />
            <label className="mb-1 block text-sm">Hue: {h}</label>
            <input className="mb-3 w-full" type="range" min={0} max={360} value={h} onChange={(e)=>setH(Number(e.target.value))} />
            <label className="mb-1 block text-sm">Saturation: {s}</label>
            <input className="mb-3 w-full" type="range" min={0} max={100} value={s} onChange={(e)=>setS(Number(e.target.value))} />
            <label className="mb-1 block text-sm">Brightness: {b}</label>
            <input className="mb-3 w-full" type="range" min={0} max={100} value={b} onChange={(e)=>setB(Number(e.target.value))} />

            {!result ? (
              <button onClick={submit} className="mt-3 min-h-11 w-full rounded-lg bg-cyan-500 font-semibold text-zinc-950">Submit</button>
            ) : (
              <div className="mt-3 space-y-3">
                <div className="rounded-lg border border-zinc-700 p-3 text-sm">
                  <p>Score: <strong>{result.score}/10</strong></p>
                  <p>Largest miss: <strong>{result.largest}</strong></p>
                  <p className="text-zinc-400">Hue off {result.hErr} · Sat off {result.sErr} · Brightness off {result.bErr}</p>
                </div>
                <button onClick={nextRound} className="min-h-11 w-full rounded-lg bg-zinc-100 font-semibold text-zinc-950">
                  {mode === "recall" ? (round < 4 ? "Next Round" : "Restart 5 Rounds") : "Try Another"}
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-300">
            <p className="font-medium">Share text</p>
            <p className="mt-2 whitespace-pre-wrap text-zinc-400">Guess which part changed color 🎨
I scored {result?.score ?? "?"}/10 on this ToonTonePlay color memory challenge: {current.targetPart}
Try it here: https://www.toontoneplay.com</p>
          </div>

          {mode === "recall" && history.length > 0 && (
            <p className="mt-3 text-sm text-cyan-300">Running total: {total.toFixed(1)}/50</p>
          )}
        </div>
      </article>
    </div>
  );
}
