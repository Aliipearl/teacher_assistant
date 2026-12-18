export default function Donut({ value, label }: { value: number; label: string }) {
  const r = 38, c = 2 * Math.PI * r;
  return (
    <figure className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90" role="img" aria-label={`${label}: ${value}%`}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#E6EBF5" strokeWidth="10" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="#C9A227" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(c * value) / 100} ${c}`} />
        <text x="50" y="50" transform="rotate(90 50 50)" textAnchor="middle" dominantBaseline="central" className="fill-navy text-[22px] font-extrabold">{value}%</text>
      </svg>
      <figcaption className="text-sm font-bold">{label}</figcaption>
    </figure>
  );
}
