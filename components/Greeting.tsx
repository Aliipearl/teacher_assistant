"use client";
import { useEffect, useState } from "react";
import { getSession, type Session } from "@/lib/session";
export default function Greeting() {
  const [s, setS] = useState<Session | null>(null);
  useEffect(() => setS(getSession()), []);
  const title = s?.role === "student" ? "يا بطل" : "أيها المعلم الكريم";
  return <h1 className="text-2xl font-extrabold">أهلًا بك{s ? ` ${s.name}` : ""} {title}</h1>;
}
