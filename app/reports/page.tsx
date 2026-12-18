import Header from "@/components/Header";
import Donut from "@/components/Donut";
import { STATS, STUDENTS } from "@/lib/config";
export default function Reports() {
  return (
    <>
      <Header title="التقارير والإحصائيات" />
      <main className="mx-auto max-w-5xl space-y-6 px-5 py-6">
        <h1 className="text-2xl font-extrabold">التقارير والإحصائيات</h1>
        <section className="flex justify-around rounded-2xl border border-navy-100 bg-white p-5">{STATS.map((s) => <Donut key={s.label} {...s} />)}</section>
        <section className="overflow-x-auto rounded-2xl border border-navy-100 bg-white">
          <table className="w-full text-right">
            <thead className="bg-navy text-white"><tr><th className="p-3">الطالب</th><th className="p-3">الدرجة</th><th className="p-3">الحضور</th></tr></thead>
            <tbody>{STUDENTS.map((s) => (
              <tr key={s.name} className="border-t border-navy-100">
                <td className="p-3 font-bold">{s.name}</td>
                <td className={`p-3 font-bold ${s.score < 70 ? "text-red-700" : ""}`}>{s.score}%</td>
                <td className="p-3">{s.attendance}%</td>
              </tr>))}</tbody>
          </table>
        </section>
        <p className="text-sm text-navy/60">البيانات الحالية تجريبية وتُعدّل من ملف lib/config.ts.</p>
      </main>
    </>
  );
}
