import { GraduationCap } from "lucide-react";
import LogoutButton from "@/components/LogoutButton";
export default function Header({ title }: { title?: string }) {
  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold text-navy"><GraduationCap size={26} /></span>
        <div>
          <p className="text-xl font-extrabold leading-tight">مساعد المعلم</p>
          <p className="text-sm text-navy-100">{title ?? "شريكك الذكي في التخطيط والتقييم"}</p>
        </div>
        <LogoutButton />
      </div>
    </header>
  );
}
