"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, ClipboardCheck, NotebookPen } from "lucide-react";
const ITEMS = [
  { href: "/home", label: "الرئيسية", Icon: Home },
  { href: "/lessons", label: "الدروس", Icon: BookOpen },
  { href: "/quizzes", label: "الاختبارات", Icon: ClipboardCheck },
  { href: "/homework", label: "التكليفات", Icon: NotebookPen },
];
export default function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="التنقل الرئيسي" className="fixed inset-x-0 bottom-0 z-20 border-t border-navy-100 bg-white">
      <ul className="mx-auto flex max-w-5xl justify-around px-2 py-2">
        {ITEMS.map(({ href, label, Icon }) => {
          const on = path.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} className={`flex w-[4.5rem] flex-col items-center gap-1 rounded-lg py-1 text-xs font-bold ${on ? "text-gold-700" : "text-navy/60"}`}>
                <Icon size={22} className={on ? "text-gold" : ""} />{label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
