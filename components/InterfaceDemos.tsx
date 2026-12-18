"use client";
import { ReactNode, useEffect, useState } from "react";
import { BookOpen, ClipboardCheck, Home, NotebookPen, Pause, Volume2, ChevronLeft } from "lucide-react";
import { HOMEWORK } from "@/lib/content";

// رسوم توضيحية مصغّرة (غير تفاعلية) تحاكي شكل الواجهة الحقيقية. تتحرك تلقائيًا ثم تثبت على آخر حالة.
// الأوقات (بالمللي ثانية) تُحسب من لحظة ظهور المشهد؛ كل وقت ينقل العرض خطوة للأمام.
function useStep(times: number[]) {
  const [s, setS] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setS(times.length); return; }
    const ids = times.map((t, i) => setTimeout(() => setS(i + 1), t));
    return () => ids.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return s;
}

function Frame({ children }: { children: ReactNode }) {
  return <div aria-hidden className="mx-auto w-full max-w-md space-y-3 rounded-2xl bg-white p-4 text-right text-navy shadow-inner">{children}</div>;
}
const ring = "ring-4 ring-gold/70 scale-105";
const tap = "transition duration-300";

// 1) شريط التنقل السفلي
export function NavDemo() {
  const s = useStep([1500, 3000, 4500]);
  const items = [[Home, "الرئيسية"], [BookOpen, "الدروس"], [ClipboardCheck, "الاختبارات"], [NotebookPen, "التكليفات"]] as const;
  return (
    <Frame>
      <ul className="flex justify-around">
        {items.map(([Icon, label], n) => (
          <li key={label} className={`${tap} flex w-20 flex-col items-center gap-1 rounded-xl py-2 text-xs font-bold ${n === s ? `bg-gold-100 text-gold-700 ${ring}` : "text-navy/60"}`}>
            <Icon size={22} />{label}
          </li>
        ))}
      </ul>
    </Frame>
  );
}

// 2) شرح الدرس: شريط التقدم + استمع + جاهز للأسئلة
export function ReadDemo() {
  const s = useStep([1800, 4200]);
  return (
    <Frame>
      <div className="h-3 overflow-hidden rounded-full bg-navy-100"><div className={`h-full bg-gold ${tap}`} style={{ width: s >= 2 ? "50%" : "25%", transitionDuration: "1s" }} /></div>
      <p className="text-xs font-bold text-navy/60">الجزء {s >= 2 ? 2 : 1} من 4</p>
      <p className="rounded-xl bg-gold-100/50 p-3 text-lg leading-loose">وُلد نبيّنا محمد ﷺ في مكة المكرمة.</p>
      <div className="flex gap-2">
        <span className={`${tap} flex items-center gap-1 rounded-xl border-2 border-navy px-3 py-1.5 text-sm font-bold ${s === 1 ? ring : ""}`}><Volume2 size={16} /> استمع{s === 1 && " ))) "}</span>
        <span className={`${tap} flex-1 rounded-xl bg-navy px-3 py-1.5 text-center text-sm font-extrabold text-white ${s === 2 ? ring : ""}`}>جاهز للأسئلة ✋</span>
      </div>
    </Frame>
  );
}

// 3) سؤال: خطأ ثم محاولة جديدة ثم تشجيع ثم «من القصة»
export function QuestionDemo() {
  const s = useStep([1200, 2400, 3800, 5200]); // 1 تلميح، 2 إجابة خاطئة، 3 إجابة صحيحة، 4 من القصة
  const wrong = s === 2;
  const right = s >= 3;
  return (
    <Frame>
      <p className="text-lg font-extrabold">صح أم خطأ؟ وُلد النبي ﷺ في مكة المكرمة.</p>
      <div className="grid grid-cols-2 gap-2">
        <span className={`${tap} rounded-xl border-2 px-3 py-2 text-center font-bold ${right ? "border-gold bg-gold-100" : "border-navy-100"} ${s === 3 ? ring : ""}`}>صح ✅</span>
        <span className={`${tap} rounded-xl border-2 px-3 py-2 text-center font-bold ${wrong ? "border-navy" : "border-navy-100"}`}>خطأ ❌</span>
      </div>
      {s === 1 && <p className="rounded-xl bg-navy-100 p-2 text-sm">💡 فكّر: أين وُلد النبي ﷺ؟</p>}
      {wrong && <p className="font-extrabold text-gold-700">لا بأس، حاول مرة أخرى 💛</p>}
      {right && <p className="font-extrabold text-gold-700">أحسنت! 🌟</p>}
      {s >= 4 && <p className="rounded-xl bg-gold-100/60 p-2 text-sm leading-relaxed">📖 <b>من القصة: </b>وُلد نبيّنا محمد ﷺ في مكة المكرمة يوم الاثنين.</p>}
    </Frame>
  );
}

// 4) التكليفات: علامات الإنجاز ثم المكافأة
export function HomeworkDemo() {
  const hw = HOMEWORK[1];
  const s = useStep([1200, 2600, 4000]);
  return (
    <Frame>
      <p className="font-extrabold">{hw.icon} {hw.title}</p>
      <ul className="space-y-1.5">
        {hw.steps.map((st, n) => (
          <li key={st} className="flex items-center gap-2 rounded-xl bg-paper p-2 text-sm">
            <span className={`${tap} grid h-5 w-5 shrink-0 place-items-center rounded border-2 border-gold text-xs font-extrabold ${n < s ? "bg-gold text-navy" : "bg-white text-transparent"} ${n === s - 1 ? ring : ""}`}>✓</span>{st}
          </li>
        ))}
      </ul>
      {s >= 3 && <p className="font-extrabold text-gold-700">أحسنت! حصلت على {hw.reward}</p>}
    </Frame>
  );
}

// 5) الاختبار النهائي: محاولة واحدة ثم نجوم
export function ExamDemo() {
  const s = useStep([1800, 3800]);
  return (
    <Frame>
      {s < 2 ? (
        <>
          <p className="text-xs font-bold text-navy/60">السؤال 3 من 10</p>
          <p className="text-lg font-extrabold">من الذي كفل النبي ﷺ بعد جدّه؟</p>
          <div className="grid gap-1.5">
            {["أبو طالب", "أبو بكر", "حليمة"].map((o, n) => (
              <span key={o} className={`${tap} rounded-xl border-2 px-3 py-1.5 font-bold ${s === 1 && n === 0 ? `border-gold bg-gold-100 ${ring}` : "border-navy-100"}`}>{o}</span>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-1 py-2 text-center">
          <p className="text-4xl">⭐⭐⭐⭐⭐</p>
          <p className="font-extrabold">أحسنت! أجبت عن 9 من 10 من المحاولة الأولى</p>
        </div>
      )}
    </Frame>
  );
}

// 6) خطة الدرس: كتابة العنوان ثم الضغط على «إنشاء الخطة»
const PLAN_TITLE = "مولد النبي محمد ﷺ ونسبه";
const PLAN = ["الأهداف", "التمهيد (7 د)", "الشرح (16 د)", "التطبيق (14 د)", "التقويم (9 د)"];
export function PlanDemo() {
  const s = useStep([2500, 3200]); // 1 زر، 2 خطة
  const [chars, setChars] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setChars(PLAN_TITLE.length); return; }
    const id = setInterval(() => setChars((c) => (c >= PLAN_TITLE.length ? c : c + 1)), 90);
    return () => clearInterval(id);
  }, []);
  return (
    <Frame>
      <p className="text-xs font-bold text-navy/60">عنوان الدرس</p>
      <p className="min-h-[2.25rem] rounded-xl border-2 border-navy-100 px-3 py-1.5 font-bold">{PLAN_TITLE.slice(0, chars)}<span className="opacity-40">|</span></p>
      <span className={`${tap} block rounded-xl bg-navy px-3 py-2 text-center font-extrabold text-white ${s === 1 ? ring : ""}`}>إنشاء الخطة</span>
      {s >= 2 && (
        <ul className="grid grid-cols-2 gap-1.5 text-sm">
          {PLAN.map((p) => <li key={p} className="scene-in rounded-lg bg-gold-100/60 px-2 py-1 font-bold">{p}</li>)}
        </ul>
      )}
    </Frame>
  );
}

// 7) أزرار هذا العرض نفسه
export function PlayerDemo() {
  const s = useStep([1500, 3000, 4500]);
  const b = "flex items-center gap-1 rounded-xl border-2 border-navy px-3 py-1.5 text-sm font-bold";
  return (
    <Frame>
      <div className="flex flex-wrap justify-center gap-2">
        <span className={`${b} ${tap} ${s === 0 ? ring : ""}`}><Pause size={16} /> إيقاف</span>
        <span className={`${b} ${tap} ${s === 1 ? ring : ""}`}><Volume2 size={16} /> تشغيل الصوت</span>
        <span className={`${b} ${tap} ${s === 2 ? ring : ""}`}>التالي <ChevronLeft size={16} /></span>
      </div>
    </Frame>
  );
}
