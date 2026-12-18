"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, School, UserRound } from "lucide-react";
import { setSession, toEnDigits, validateNationalId, type Role } from "@/lib/session";

const ROLES: { id: Role; label: string; Icon: typeof School }[] = [
  { id: "student", label: "طالب", Icon: UserRound },
  { id: "teacher", label: "معلم", Icon: School },
];
const field = "w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-lg focus:border-gold";

export default function Login() {
  const router = useRouter();
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [nid, setNid] = useState("");
  const [errors, setErrors] = useState<{ role?: string; name?: string; nid?: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!role) err.role = "اختر: طالب أم معلم.";
    if (name.trim().length < 2) err.name = "اكتب اسمك (حرفان على الأقل).";
    const nidErr = validateNationalId(nid);
    if (nidErr) err.nid = nidErr;
    setErrors(err);
    if (Object.keys(err).length || !role) return;
    setSession({ role, name: name.trim() });
    router.push("/intro");
  };

  return (
    <main className="mx-auto grid min-h-screen max-w-md content-center gap-6 px-5 py-8">
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-navy text-gold"><GraduationCap size={36} /></span>
        <h1 className="mt-3 text-3xl font-extrabold">مساعد المعلم</h1>
        <p className="mt-1 text-navy/70">سجّل دخولك لتبدأ</p>
      </div>

      <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
        <fieldset>
          <legend className="mb-2 text-sm font-bold">هل أنت طالب أم معلم؟</legend>
          <div className="grid grid-cols-2 gap-3">
            {ROLES.map(({ id, label, Icon }) => (
              <label key={id} className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 px-3 py-4 font-extrabold ${role === id ? "border-gold bg-gold-100" : "border-navy-100 bg-white hover:border-gold"}`}>
                <input type="radio" name="role" value={id} checked={role === id} onChange={() => setRole(id)} className="sr-only" />
                <Icon size={30} />{label}
              </label>
            ))}
          </div>
          {errors.role && <p role="alert" className="mt-2 text-sm font-bold text-red-700">{errors.role}</p>}
        </fieldset>

        <label className="block space-y-1.5">
          <span className="text-sm font-bold">الاسم</span>
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="اكتب اسمك" autoComplete="name" />
          {errors.name && <span role="alert" className="block text-sm font-bold text-red-700">{errors.name}</span>}
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-bold">الرقم القومي (14 رقمًا)</span>
          <input className={`${field} text-left tracking-widest`} dir="ltr" inputMode="numeric" maxLength={14} value={nid}
            onChange={(e) => setNid(toEnDigits(e.target.value).replace(/\D/g, ""))} placeholder="••••••••••••••" autoComplete="off" />
          {errors.nid && <span role="alert" className="block text-sm font-bold text-red-700">{errors.nid}</span>}
        </label>

        <button type="submit" className="w-full rounded-xl bg-navy px-5 py-3 text-lg font-extrabold text-white hover:bg-navy-700">تسجيل الدخول</button>
      </form>
    </main>
  );
}
