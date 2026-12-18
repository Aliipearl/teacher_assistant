import { notFound } from "next/navigation";
import Header from "@/components/Header";
import LessonPlayer from "@/components/LessonPlayer";
import { LESSONS } from "@/lib/content";
export function generateStaticParams() { return LESSONS.map((l) => ({ id: l.id })); }
export default function LessonPage({ params }: { params: { id: string } }) {
  const lesson = LESSONS.find((l) => l.id === params.id);
  if (!lesson) notFound();
  return (
    <>
      <Header title={lesson.title} />
      <main className="mx-auto max-w-3xl space-y-4 px-5 py-6">
        <LessonPlayer lesson={lesson} />
        <details className="rounded-xl bg-navy-100 p-3 text-sm"><summary className="cursor-pointer font-bold">ملاحظة للمعلم</summary><p className="mt-2 leading-relaxed">{lesson.note}</p></details>
      </main>
    </>
  );
}
