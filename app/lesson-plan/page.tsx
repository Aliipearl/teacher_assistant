"use client";
import { useState } from "react";
import Header from "@/components/Header";
import { Btn, Empty, Input, Page, Select } from "@/components/Form";
import { LEARNER_NOTE, LESSON_IDEAS, STAGES, SUBJECTS } from "@/lib/config";
export default function LessonPlan() {
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [stage, setStage] = useState(STAGES[0]);
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState("45");
  const [plan, setPlan] = useState<{ h: string; t: string }[] | null>(null);
  const make = () => {
    if (!title.trim()) return;
    const m = Number(minutes) || 45;
    setPlan([
      { h: "الأهداف", t: `أن يتعرف الطالب على «${title}» من خلال صور وجمل قصيرة.` },
      { h: `التمهيد (${Math.round(m * 0.15)} د)`, t: "عرض جدول بصري بخطوات الحصة، ثم صورة مشوّقة عن الدرس." },
      { h: `الشرح (${Math.round(m * 0.35)} د)`, t: `قصة اجتماعية مصوّرة أو فيديو السيرة عن «${title}»، بجمل قصيرة وواضحة.` },
      { h: `التطبيق (${Math.round(m * 0.3)} د)`, t: "حل أسئلة الدرس مع ربط كل إجابة بجملة من القصة." },
      { h: `التقويم (${Math.round(m * 0.2)} د)`, t: "تعزيز فوري عند كل إجابة صحيحة، وإتاحة وقت كافٍ دون ضغط." },
    ]);
  };
  return (
    <>
      <Header title="إنشاء خطة درس" />
      <Page title="إنشاء خطة درس" hint="أدخل بيانات الدرس لنبني لك خطة جاهزة."
        form={<><Select label="المادة" options={SUBJECTS} value={subject} onChange={setSubject} />
          <Select label="المرحلة" options={STAGES} value={stage} onChange={setStage} />
          <Input label="عنوان الدرس" value={title} onChange={setTitle} placeholder={LESSON_IDEAS[0]} />
          <Input label="مدة الحصة (دقيقة)" type="number" value={minutes} onChange={setMinutes} />
          <Btn onClick={make}>إنشاء الخطة</Btn></>}
        result={plan ? <div className="space-y-3"><p className="font-extrabold">{title} — {stage}</p><p className="text-sm text-navy/70">{LEARNER_NOTE}</p>
          {plan.map((p) => <div key={p.h}><p className="font-bold text-gold-700">{p.h}</p><p>{p.t}</p></div>)}</div>
          : <Empty text="اكتب عنوان الدرس ثم اضغط «إنشاء الخطة» لتظهر هنا." />} />
    </>
  );
}
