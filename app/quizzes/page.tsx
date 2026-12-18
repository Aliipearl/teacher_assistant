"use client";
import { useState } from "react";
import Header from "@/components/Header";
import { QuizRunner } from "@/components/Quiz";
import { EXAMS } from "@/lib/content";
export default function Quizzes() {
  const [id, setId] = useState<string | null>(null);
  const exam = EXAMS.find((q) => q.id === id);
  return (
    <>
      <Header title="الاختبارات النهائية" />
      <main className="mx-auto max-w-3xl space-y-4 px-5 py-6">
        <h1 className="text-2xl font-extrabold">الاختبارات النهائية</h1>
        {exam ? (
          <section className="space-y-4 rounded-2xl border border-navy-100 bg-white p-5">
            <QuizRunner title={exam.title} questions={exam.questions} />
            <button className="text-sm font-bold underline" onClick={() => setId(null)}>الرجوع إلى قائمة الاختبارات</button>
          </section>
        ) : (
          <>
            <p className="rounded-xl bg-navy-100 p-3 text-sm leading-relaxed">أسئلة جديدة تختلف عن أسئلة الدروس والتكليفات: مواقف من القصة وأسباب وترتيب أحداث، بأربعة اختيارات ومحاولة واحدة لكل سؤال. بعد كل إجابة تظهر الجملة من القصة التي فيها الجواب.</p>
            {EXAMS.map((q) => (
              <button key={q.id} onClick={() => setId(q.id)} className="w-full rounded-2xl border border-navy-100 bg-white p-5 text-right hover:border-gold">
                <p className="text-xl font-extrabold">{q.kind === "unit" ? "🏆 " : "📝 "}{q.title}</p>
                <p className="text-sm text-navy/70">{q.questions.length} {q.questions.length > 10 ? "سؤالًا" : "أسئلة"}</p>
              </button>
            ))}
          </>
        )}
      </main>
    </>
  );
}
