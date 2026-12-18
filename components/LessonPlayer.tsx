"use client";
import Link from "next/link";
import { useState } from "react";
import type { Lesson } from "@/lib/content";
import { NextBtn, Question, speak } from "./Quiz";
export default function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [p, setP] = useState(0); const [phase, setPhase] = useState<"learn" | "ask">("learn");
  const [qi, setQi] = useState(0); const [ok, setOk] = useState(false);
  const n = lesson.parts.length;
  if (p >= n) {
    return (
      <div className="space-y-4 rounded-2xl border border-gold bg-gold-100/50 p-6 text-center">
        <p className="text-5xl">🎉</p>
        <p className="text-2xl font-extrabold">أحسنت! أنهيت الدرس</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[["/quizzes", "الاختبار النهائي 📝"], ["/homework", "التكليفات 📒"]].map(([h, t]) => (
            <Link key={h} href={h} className="rounded-xl bg-navy px-4 py-3 font-extrabold text-white">{t}</Link>
          ))}
        </div>
      </div>
    );
  }
  const part = lesson.parts[p];
  const next = () => {
    setOk(false);
    if (qi + 1 < part.questions.length) setQi(qi + 1);
    else { setQi(0); setPhase("learn"); setP(p + 1); }
  };
  return (
    <div className="space-y-5">
      <div className="h-3 overflow-hidden rounded-full bg-navy-100" role="progressbar" aria-valuenow={Math.round((p / n) * 100)}>
        <div className="h-full bg-gold" style={{ width: `${((p + (phase === "ask" ? 0.5 : 0)) / n) * 100}%` }} />
      </div>
      <p className="text-sm font-bold text-navy/60">الجزء {p + 1} من {n}</p>
      {phase === "learn" ? (
        <div className="space-y-4 rounded-2xl border border-navy-100 bg-white p-6">
          <p className="text-center text-7xl" aria-hidden>{part.icon}</p>
          <h2 className="text-2xl font-extrabold text-gold-700">{part.title}</h2>
          {part.text.map((t) => <p key={t} className="rounded-xl bg-gold-100/50 p-4 text-2xl leading-loose">{t}</p>)}
          <button onClick={() => speak(part.text.join(". "))} className="rounded-xl border-2 border-navy px-4 py-2 font-bold">🔊 استمع</button>
          <NextBtn onClick={() => setPhase("ask")}>جاهز للأسئلة ✋</NextBtn>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-navy-100 bg-white p-6">
          <p className="font-bold text-gold-700">أسئلة: {part.title} ({qi + 1}/{part.questions.length})</p>
          <Question key={`${p}-${qi}`} q={part.questions[qi]} retry onDone={() => setOk(true)} />
          {ok && <NextBtn onClick={next}>{qi + 1 < part.questions.length ? "السؤال التالي" : p + 1 < n ? "الجزء التالي" : "أنهيت الدرس 🎉"}</NextBtn>}
          <button onClick={() => setPhase("learn")} className="text-sm font-bold underline">إعادة قراءة الشرح</button>
        </div>
      )}
    </div>
  );
}
