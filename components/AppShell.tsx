"use client";
import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import PlatformQR from "@/components/PlatformQR";
import { getSession } from "@/lib/session";
export default function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const isLogin = path === "/";
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (isLogin) { setOk(true); return; }
    if (getSession()) setOk(true); else router.replace("/");
  }, [path, isLogin, router]);
  const showNav = !isLogin && path !== "/intro";
  if (!ok) return null;
  return <><div className={isLogin ? "" : "pb-24"}>{children}{!isLogin && <PlatformQR />}</div>{showNav && <BottomNav />}</>;
}
