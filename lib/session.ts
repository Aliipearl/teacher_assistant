export type Role = "student" | "teacher";
export type Session = { role: Role; name: string };
const KEY = "ta:session";

export function getSession(): Session | null {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "null"); return v?.role && v?.name ? v : null; } catch { return null; }
}
// لا نحفظ الرقم القومي إطلاقًا؛ نحفظ فقط الدور والاسم على هذا الجهاز.
export function setSession(s: Session) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }
export function clearSession() { try { localStorage.removeItem(KEY); } catch {} }

// يحوّل الأرقام العربية (٠-٩) والفارسية إلى أرقام إنجليزية
export function toEnDigits(s: string) {
  return s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

// الرقم القومي المصري: 14 رقمًا؛ الأول 2 أو 3 (القرن)، ثم تاريخ الميلاد YYMMDD، ثم كود المحافظة
export function validateNationalId(raw: string): string | null {
  const id = toEnDigits(raw).replace(/\s/g, "");
  if (!/^\d{14}$/.test(id)) return "الرقم القومي يتكون من 14 رقمًا.";
  if (!/^[23]/.test(id)) return "الرقم القومي غير صحيح: يجب أن يبدأ بالرقم 2 أو 3.";
  const year = (id[0] === "2" ? 1900 : 2000) + Number(id.slice(1, 3));
  const month = Number(id.slice(3, 5)), day = Number(id.slice(5, 7));
  const d = new Date(year, month - 1, day);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return "تاريخ الميلاد داخل الرقم القومي غير صحيح.";
  return null;
}
