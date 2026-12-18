"use client";
import { ReactNode } from "react";
const base = "w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-base focus:border-gold";
export function Select({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block space-y-1.5"><span className="text-sm font-bold">{label}</span>
      <select className={base} value={value} onChange={(e) => onChange(e.target.value)}>{options.map((o) => <option key={o}>{o}</option>)}</select>
    </label>
  );
}
export function Input({ label, value, onChange, placeholder, type = "text" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <label className="block space-y-1.5"><span className="text-sm font-bold">{label}</span>
      <input className={base} type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
export function Page({ title, hint, form, result }: { title: string; hint: string; form: ReactNode; result: ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl px-5 py-6">
      <h1 className="text-2xl font-extrabold">{title}</h1>
      <p className="mt-1 text-navy/70">{hint}</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="space-y-4 rounded-2xl border border-navy-100 bg-white p-5">{form}</section>
        <section aria-live="polite" className="rounded-2xl border border-gold/40 bg-gold-100/40 p-5">{result}</section>
      </div>
    </div>
  );
}
export const Btn = ({ children, onClick }: { children: ReactNode; onClick: () => void }) => (
  <button onClick={onClick} className="w-full rounded-xl bg-navy px-5 py-3 font-extrabold text-white hover:bg-navy-700">{children}</button>
);
export const Empty = ({ text }: { text: string }) => <p className="grid h-full min-h-40 place-items-center text-center text-navy/60">{text}</p>;
