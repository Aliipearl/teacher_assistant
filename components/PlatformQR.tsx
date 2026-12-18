"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { PLATFORM_URL } from "@/lib/config";

// QR كود المنصة: يظهر في آخر كل صفحة
export default function PlatformQR() {
  const [src, setSrc] = useState("");
  const [url, setUrl] = useState("");
  useEffect(() => {
    const u = PLATFORM_URL || window.location.origin;
    setUrl(u);
    QRCode.toDataURL(u, { margin: 1, width: 360, color: { dark: "#0B1F4B", light: "#FFFFFF" } }).then(setSrc).catch(() => {});
  }, []);
  return (
    <footer className="mx-auto mt-10 max-w-3xl px-5 pb-6">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-navy-100 bg-white p-5 text-center sm:flex-row sm:text-right">
        {src && <img src={src} alt="QR كود لفتح منصة مساعد المعلم" width={140} height={140} className="rounded-xl border border-navy-100" />}
        <div className="space-y-1">
          <p className="text-lg font-extrabold">امسح الرمز لفتح المنصة</p>
          <p className="text-sm text-navy/70">شارك المنصة مع الأسرة والزملاء بمسح الرمز بكاميرا الجوال.</p>
          <p dir="ltr" className="break-all text-sm font-bold text-gold-700">{url}</p>
        </div>
      </div>
    </footer>
  );
}
