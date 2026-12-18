"use client";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { QuizRunner } from "@/components/Quiz";
import { HOMEWORK, HOMEWORK_QUESTIONS, LESSONS, type Homework, type HomeworkSet } from "@/lib/content";
function Item({ h }: { h: Homework }) {
  const key = `hw:${h.id}`;
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(key) ?? "[]")); } catch {} }, [key]);
  const toggle = (i: number) => {
    const n = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    setDone(n); try { localStorage.setItem(key, JSON.stringify(n)); } catch {}
  };
  const all = done.length === h.steps.length;
  return (
    <section className="space-y-3 rounded-2xl border border-navy-100 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold">{h.icon} {h.title}</h2>
        <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-gold-700">{h.minutes} دقائق</span>
      </div>
      <ul className="space-y-2">
        {h.steps.map((s, i) => (
          <li key={s}><label className="flex cursor-pointer items-center gap-3 rounded-xl bg-paper p-3 text-lg">
            <input type="checkbox" className="h-6 w-6 accent-[#C9A227]" checked={done.includes(i)} onChange={() => toggle(i)} />{s}</label></li>
        ))}
      </ul>
      {all && <p className="text-xl font-extrabold text-gold-700">أحسنت! حصلت على {h.reward}</p>}
      <p className="rounded-xl bg-navy-100 p-3 text-sm"><b>إرشاد لولي الأمر: </b>{h.tip}</p>
    </section>
  );
}
function Practice({ set }: { set: HomeworkSet }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="space-y-3 rounded-2xl border-2 border-gold bg-gold-100/40 p-5">
      <h3 className="text-xl font-extrabold">✏️ أسئلة التكليف</h3>
      <p className="text-sm text-navy/70">تمرين خفيف: صح أم خطأ وأكمل. يمكنك المحاولة مرة أخرى واستخدام التلميح.</p>
      {open ? (
        <QuizRunner title="أسئلة التكليف" questions={set.questions} retry doneLabel="أعد التمرين" />
      ) : (
        <button onClick={() => setOpen(true)} className="w-full rounded-2xl bg-navy px-5 py-3 text-lg font-extrabold text-white hover:bg-navy-700">ابدأ الأسئلة</button>
      )}
      <p className="rounded-xl bg-white p-3 text-sm"><b>حديث مع الأسرة: </b>{set.talk}</p>
    </section>
  );
}
export default function HomeworkPage() {
  return (
    <>
      <Header title="التكليفات المنزلية" />
      <main className="mx-auto max-w-3xl space-y-6 px-5 py-6">
        <h1 className="text-2xl font-extrabold">تكليفات قصيرة وسهلة مع الأسرة</h1>
        {LESSONS.map((l) => (
          <div key={l.id} className="space-y-3">
            <h2 className="text-lg font-extrabold text-gold-700">{l.icon} {l.title}</h2>
            {HOMEWORK.filter((h) => h.lessonId === l.id).map((h) => <Item key={h.id} h={h} />)}
            {HOMEWORK_QUESTIONS.filter((x) => x.lessonId === l.id).map((x) => <Practice key={x.lessonId} set={x} />)}
          </div>
        ))}
      </main>
    </>
  );
}
