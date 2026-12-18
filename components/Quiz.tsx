"use client";
import { useState } from "react";
import type { Q } from "@/lib/content";
const PRAISE = ["أحسنت! 🌟", "ممتاز! 👏", "رائع! ⭐", "برافو! 🎉"];
export const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];
export function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text); u.lang = "ar-SA"; u.rate = 0.8;
  window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
}
export function Question({ q, retry, onDone }: { q: Q; retry: boolean; onDone: (firstTry: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const [msg, setMsg] = useState("");
  const [showHint, setShowHint] = useState(false);
  const locked = retry ? picked === q.answer : picked !== null;
  const pick = (i: number) => {
    if (locked) return;
    setPicked(i); setTries((t) => t + 1);
    if (i === q.answer) { setMsg(praise()); onDone(tries === 0); }
    else if (retry) setMsg("لا بأس، حاول مرة أخرى 💛");
    else { setMsg("الإجابة الصحيحة باللون الذهبي 💛"); onDone(false); }
  };
  return (
    <div className="space-y-4">
      <p className="text-2xl font-extrabold leading-relaxed">{q.q}</p>
      <div className="grid gap-3">
        {q.options.map((o, i) => {
          const good = locked && i === q.answer;
          return (
            <button key={o} onClick={() => pick(i)}
              className={`rounded-2xl border-2 px-5 py-4 text-right text-xl font-bold ${good ? "border-gold bg-gold-100" : "border-navy-100 bg-white hover:border-gold"}`}>
              {o}
            </button>
          );
        })}
      </div>
      {!locked && q.hint && (
        <button type="button" onClick={() => setShowHint(true)} className="text-sm font-bold underline">💡 تلميح</button>
      )}
      {showHint && !locked && q.hint && <p className="rounded-xl bg-navy-100 p-3 text-lg">💡 {q.hint}</p>}
      {msg && <p aria-live="polite" className="text-xl font-extrabold text-gold-700">{msg}</p>}
      {locked && q.from && <p className="rounded-xl bg-gold-100/60 p-3 text-lg leading-relaxed">📖 <b>من القصة: </b>{q.from}</p>}
    </div>
  );
}
export function NextBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick} className="w-full rounded-2xl bg-navy px-5 py-4 text-xl font-extrabold text-white hover:bg-navy-700">{children}</button>;
}
export function QuizRunner({ title, questions, retry = false, doneLabel = "أعد الاختبار" }: { title: string; questions: Q[]; retry?: boolean; doneLabel?: string }) {
  const [i, setI] = useState(0); const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false); const [run, setRun] = useState(0);
  if (i >= questions.length) {
    const stars = Math.round((score / questions.length) * 5);
    return (
      <div className="space-y-4 text-center">
        <p className="text-5xl" aria-label={`${stars} نجوم`}>{"⭐".repeat(stars) || "💛"}</p>
        <p className="text-2xl font-extrabold">أحسنت! أجبت عن {score} من {questions.length} إجابة صحيحة من المحاولة الأولى</p>
        <NextBtn onClick={() => { setI(0); setScore(0); setAnswered(false); setRun(run + 1); }}>{doneLabel}</NextBtn>
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <p className="text-sm font-bold text-navy/60">{title} — السؤال {i + 1} من {questions.length}</p>
      <Question key={`${run}-${i}`} q={questions[i]} retry={retry} onDone={(ok) => { if (ok) setScore((s) => s + 1); setAnswered(true); }} />
      {answered && <NextBtn onClick={() => { setI(i + 1); setAnswered(false); }}>التالي</NextBtn>}
    </div>
  );
}
