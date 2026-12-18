"use client";
import { ReactNode, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";

export type Scene = { icon: ReactNode; title: string; text: string; points: string[]; demo?: ReactNode };

// مشغّل فيديو متحرك: مشاهد تتغير تلقائيًا، مع تعليق صوتي اختياري (ينتقل للمشهد التالي عند انتهاء الصوت).
export default function ScenePlayer({ scenes, onFinish, finishLabel = "ابدأ الآن", sceneMs = 7000 }: {
  scenes: Scene[]; onFinish: () => void; finishLabel?: string; sceneMs?: number;
}) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const live = useRef({ playing, last: false });
  const last = i === scenes.length - 1;
  live.current = { playing, last };
  const { icon, title, text, points, demo } = scenes[i];
  const dur = sound ? 30000 : sceneMs; // مع الصوت: المؤقت احتياطي فقط

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);
  useEffect(() => {
    clearTimeout(timer.current);
    if (playing && !last) timer.current = setTimeout(() => setI((n) => n + 1), dur);
    return () => clearTimeout(timer.current);
  }, [i, playing, last, dur]);
  useEffect(() => {
    if (!sound || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(`${title}. ${text}`);
    u.lang = "ar-SA"; u.rate = 0.85;
    u.onend = () => { if (live.current.playing && !live.current.last) setI((n) => n + 1); };
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    return () => { u.onend = null; window.speechSynthesis.cancel(); };
  }, [i, sound, title, text]);
  useEffect(() => () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }, []);

  const btn = "flex items-center gap-1.5 rounded-xl border border-white/30 px-3 py-2 text-sm font-bold hover:bg-white/10 disabled:opacity-40";
  return (
    <div className="overflow-hidden rounded-3xl bg-navy text-white shadow-lg">
      <div className="flex gap-1.5 p-4" aria-hidden>
        {scenes.map((_, n) => (
          <span key={n} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
            <span className={`block h-full bg-gold ${n < i ? "w-full" : ""}`}
              style={n === i ? { width: playing ? undefined : "100%", animation: playing ? `bar ${dur}ms linear forwards` : undefined } : undefined} />
          </span>
        ))}
      </div>
      <div key={i} className="scene-in grid min-h-[22rem] place-items-center px-6 pb-4 text-center" aria-live="polite">
        <div className="space-y-4">
          <span className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-gold text-5xl text-navy">{icon}</span>
          <h2 className="text-3xl font-extrabold">{title}</h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-navy-100">{text}</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {points.map((p) => <li key={p} className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold">{p}</li>)}
          </ul>
          {demo && <div className="pt-2">{demo}</div>}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 p-4">
        <div className="flex gap-2">
          <button className={btn} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "إيقاف مؤقت" : "تشغيل"}>
            {playing ? <Pause size={18} /> : <Play size={18} />}{playing ? "إيقاف" : "تشغيل"}
          </button>
          <button className={btn} onClick={() => setSound((s) => !s)} aria-pressed={sound}>
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}{sound ? "الصوت يعمل" : "تشغيل الصوت"}
          </button>
        </div>
        <div className="flex gap-2">
          <button className={btn} onClick={() => setI((n) => n - 1)} disabled={i === 0}><ChevronRight size={18} />السابق</button>
          {last
            ? <button onClick={onFinish} className="rounded-xl bg-gold px-5 py-2 font-extrabold text-navy hover:bg-gold-100">{finishLabel}</button>
            : <button className={btn} onClick={() => setI((n) => n + 1)}>التالي<ChevronLeft size={18} /></button>}
        </div>
      </div>
    </div>
  );
}
