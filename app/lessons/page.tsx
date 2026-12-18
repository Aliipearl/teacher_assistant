import Link from "next/link";
import Header from "@/components/Header";
import SiraPromo from "@/components/SiraPromo";
import { LESSONS, TIMELINE } from "@/lib/content";
import { SIRA_VIDEO_ID, SIRA_VIDEO_LINK } from "@/lib/config";
export default function Lessons() {
  return (
    <>
      <Header title="الدروس" />
      <main className="mx-auto max-w-3xl space-y-6 px-5 py-6">
        <h1 className="text-2xl font-extrabold">قصة سيرة النبي ﷺ: من المولد إلى بداية الوحي</h1>

        <section className="space-y-3" aria-label="ملخص حياة النبي في دقيقة">
          <h2 className="text-lg font-extrabold text-gold-700">🎬 حياة النبي ﷺ في دقيقة</h2>
          <SiraPromo />
        </section>

        <section className="space-y-3 rounded-2xl border border-navy-100 bg-white p-5" aria-label="فيديو قصة سيرة النبي">
          <h2 className="text-lg font-extrabold text-gold-700">📺 شاهد قصة سيرة النبي ﷺ</h2>
          <div className="aspect-video overflow-hidden rounded-2xl bg-navy">
            <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${SIRA_VIDEO_ID}`} title="فيديو قصة سيرة النبي ﷺ"
              allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
          </div>
          <a href={SIRA_VIDEO_LINK} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline">إن لم يظهر الفيديو، افتحه على يوتيوب</a>
        </section>

        <section className="rounded-2xl border border-navy-100 bg-white p-5" aria-label="الخط الزمني">
          <h2 className="mb-3 text-lg font-extrabold text-gold-700">🗓️ حياة النبي ﷺ على خط زمني</h2>
          <ol className="space-y-2">
            {TIMELINE.map((t) => (
              <li key={t.age + t.text}>
                <Link href={`/lessons/${t.lesson}`} className="flex items-center gap-3 rounded-xl bg-paper p-3 hover:bg-gold-100/50">
                  <span className="text-3xl" aria-hidden>{t.icon}</span>
                  <span><b className="block text-gold-700">{t.age}</b>{t.text}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-extrabold">الدروس: شرح مبسّط وأسئلة بعد كل جزء</h2>
          {LESSONS.map((l, n) => (
            <Link key={l.id} href={`/lessons/${l.id}`} className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 hover:border-gold">
              <span className="text-5xl" aria-hidden>{l.icon}</span>
              <div>
                <p className="text-sm font-bold text-gold-700">الدرس {n + 1} • {l.ages}</p>
                <p className="text-xl font-extrabold">{l.title}</p>
                <p className="text-sm text-navy/70">{l.parts.length} أجزاء • أهدافي: {l.goals.join("، ")}</p>
              </div>
            </Link>
          ))}
        </section>

        <p className="text-sm text-navy/60">المصادر: سيرة ابن هشام، البداية والنهاية لابن كثير، الرحيق المختوم، صحيح البخاري، صحيح مسلم. يُنصح بمراجعة المحتوى مع المرجع المعتمد لديك.</p>
      </main>
    </>
  );
}
