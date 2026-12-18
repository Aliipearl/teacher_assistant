"use client";
import { BookOpen, ClipboardCheck, FileText, HelpCircle, MousePointerClick, NotebookPen, PlayCircle, Navigation } from "lucide-react";
import ScenePlayer, { type Scene } from "@/components/ScenePlayer";
import { ExamDemo, HomeworkDemo, NavDemo, PlanDemo, PlayerDemo, QuestionDemo, ReadDemo } from "@/components/InterfaceDemos";

// برومو يشرح الواجهة التفاعلية خطوة بخطوة: كل مشهد معه رسم متحرك يحاكي الشاشة الحقيقية.
const SCENES: Scene[] = [
  { icon: <MousePointerClick size={52} />, title: "جولة في الواجهة التفاعلية", text: "كل شيء في المنصة بضغطة واحدة: تقرأ، تستمع، تجيب، فيأتيك التشجيع فورًا.", points: ["أزرار كبيرة وواضحة", "تعزيز فوري", "بدون ضغط"] },
  { icon: <Navigation size={52} />, title: "شريط التنقل السفلي", text: "في أسفل كل صفحة أربعة أزرار تنقلك بين الرئيسية والدروس والاختبارات والتكليفات.", points: ["ثابت في كل الصفحات", "القسم الحالي يظهر بالذهبي"], demo: <NavDemo /> },
  { icon: <BookOpen size={52} />, title: "اقرأ واستمع", text: "الدرس مقسّم إلى أجزاء قصيرة. اضغط «استمع» لسماع النص، وشريط التقدم يريك أين وصلت.", points: ["جمل قصيرة", "زر «استمع»", "شريط التقدم"], demo: <ReadDemo /> },
  { icon: <HelpCircle size={52} />, title: "أجب واختر", text: "بعد كل جزء سؤالان. إن أخطأت فلا بأس: حاول مرة أخرى أو اضغط «تلميح». وبعد الإجابة تظهر الجملة التي فيها الجواب.", points: ["محاولة جديدة", "💡 تلميح", "📖 من القصة"], demo: <QuestionDemo /> },
  { icon: <NotebookPen size={52} />, title: "التكليفات", text: "ضع علامة ✓ أمام كل خطوة تنجزها مع أسرتك، وعند اكتمالها تحصل على نجمة أو ملصق.", points: ["علامات إنجاز", "مكافأة", "إرشاد لولي الأمر"], demo: <HomeworkDemo /> },
  { icon: <ClipboardCheck size={52} />, title: "الاختبار النهائي", text: "لكل سؤال محاولة واحدة، وفي النهاية تظهر نجومك حسب إجاباتك الصحيحة من المحاولة الأولى.", points: ["محاولة واحدة", "نجوم في النهاية", "إعادة الاختبار"], demo: <ExamDemo /> },
  { icon: <FileText size={52} />, title: "خطة الدرس للمعلم", text: "اكتب عنوان الدرس ومدة الحصة، ثم اضغط «إنشاء الخطة» لتظهر خطة جاهزة موزّعة على الوقت.", points: ["أهداف", "شرح وتطبيق", "تقويم"], demo: <PlanDemo /> },
  { icon: <PlayCircle size={52} />, title: "تحكّم كما تريد", text: "في هذا العرض أزرار إيقاف وصوت وتالٍ. والآن جرّب بنفسك، فالدروس بانتظارك.", points: ["إيقاف مؤقت", "تعليق صوتي", "السابق والتالي"], demo: <PlayerDemo /> },
];

export default function InterfacePromo({ onFinish }: { onFinish: () => void }) {
  return <ScenePlayer scenes={SCENES} onFinish={onFinish} finishLabel="ابدأ بالدروس" sceneMs={9000} />;
}
