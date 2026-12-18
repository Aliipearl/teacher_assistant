"use client";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import InterfacePromo from "@/components/InterfacePromo";

export default function Tour() {
  const router = useRouter();
  const go = () => router.push("/lessons");
  return (
    <>
      <Header title="جولة في الواجهة" />
      <main className="mx-auto max-w-3xl space-y-5 px-5 py-6">
        <div>
          <h1 className="text-2xl font-extrabold">برومو الواجهة التفاعلية</h1>
          <p className="mt-1 text-navy/70">فيديو قصير متحرك يشرح كيف تستخدم الدروس والأسئلة والتكليفات والاختبارات وخطة الدرس.</p>
        </div>
        <InterfacePromo onFinish={go} />
        <button onClick={() => router.push("/home")} className="mx-auto block text-sm font-bold underline">العودة إلى الصفحة الرئيسية</button>
      </main>
    </>
  );
}
