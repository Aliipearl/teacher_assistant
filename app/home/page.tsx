import Link from "next/link";
import { BookOpen, ClipboardCheck, NotebookPen, FileText, BarChart3 } from "lucide-react";
import Header from "@/components/Header";
import Donut from "@/components/Donut";
import Greeting from "@/components/Greeting";
import { RECENT_LESSONS, STATS } from "@/lib/config";
const ACTIONS = [
  { href: "/lessons", label: "الدروس والشرح", Icon: BookOpen },
  { href: "/quizzes", label: "الاختبارات النهائية", Icon: ClipboardCheck },
  { href: "/homework", label: "التكليفات", Icon: NotebookPen },
  { href: "/lesson-plan", label: "خطة الدرس", Icon: FileText },
  { href: "/reports", label: "تقارير الطلاب", Icon: BarChart3 },
];
export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl space-y-8 px-5 py-6">
        <section>
          <Greeting />
          <p className="mt-1 text-navy/70">ماذا تريد أن تنجز اليوم؟ اختر من الأدوات التالية.</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/intro" className="inline-flex items-center gap-2 text-sm font-bold text-gold-700 underline">▶ شاهد الفيديو التعريفي بالمنصة</Link>
            <Link href="/tour" className="inline-flex items-center gap-2 text-sm font-bold text-gold-700 underline">🎬 برومو الواجهة التفاعلية</Link>
          </div>
        </section>
        <section className="grid grid-cols-2 gap-4 md:grid-cols-3" aria-label="الأدوات الرئيسية">
          {ACTIONS.map(({ href, label, Icon }) => (
            <Link key={href} href={href} className="group flex min-h-36 flex-col items-center justify-center gap-3 rounded-2xl border border-navy-100 bg-white p-4 text-center font-extrabold shadow-sm hover:border-gold">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy text-gold group-hover:bg-gold group-hover:text-navy"><Icon size={28} /></span>
              {label}
            </Link>
          ))}
        </section>
        <section className="rounded-2xl border border-navy-100 bg-white p-5">
          <h2 className="mb-4 text-lg font-extrabold">إحصائيات هذا الشهر</h2>
          <div className="flex justify-around">{STATS.map((s) => <Donut key={s.label} {...s} />)}</div>
        </section>
        <section>
          <h2 className="mb-3 text-lg font-extrabold">أحدث الدروس</h2>
          <ul className="space-y-3">
            {RECENT_LESSONS.map((l) => (
              <li key={l.title} className="flex items-center justify-between rounded-xl border border-navy-100 bg-white px-4 py-3">
                <div><p className="font-bold">{l.title}</p><p className="text-sm text-navy/60">{l.subject}</p></div>
                <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-gold-700">{l.date}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
