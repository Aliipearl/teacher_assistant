"use client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { clearSession } from "@/lib/session";
export default function LogoutButton() {
  const router = useRouter();
  return (
    <button onClick={() => { clearSession(); router.replace("/"); }} className="ms-auto flex items-center gap-1.5 rounded-lg border border-white/30 px-3 py-1.5 text-sm font-bold hover:bg-white/10">
      <LogOut size={16} />خروج
    </button>
  );
}
