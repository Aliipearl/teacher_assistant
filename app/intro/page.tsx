"use client";
import { useRouter } from "next/navigation";
import IntroVideo from "@/components/IntroVideo";
import { INTRO_VIDEO_URL } from "@/lib/config";

export default function Intro() {
  const router = useRouter();
  const go = () => router.push("/home");
  return (
    <main className="mx-auto max-w-3xl space-y-5 px-5 py-8">
      <div>
        <h1 className="text-2xl font-extrabold">تعرّف على المنصة</h1>
        <p className="mt-1 text-navy/70">فيديو قصير يشرح مميزات المنصة وكل ما فيها من دروس وأنشطة وأسئلة وتكليفات.</p>
      </div>
      {INTRO_VIDEO_URL ? (
        <video className="w-full rounded-3xl bg-navy" src={INTRO_VIDEO_URL} controls playsInline onEnded={go} />
      ) : (
        <IntroVideo onFinish={go} />
      )}
      <button onClick={go} className="mx-auto block text-sm font-bold underline">تخطّي والانتقال إلى الصفحة الرئيسية</button>
    </main>
  );
}
