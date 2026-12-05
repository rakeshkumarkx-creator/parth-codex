import type { MlmPlanCard } from "@/data/siteData";

export default function MlmPlanDiagram({
  type,
}: {
  type: MlmPlanCard["diagramType"];
}) {
  return (
    <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0D2154] p-3">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />

      {type === "binary" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          <line x1="100" y1="20" x2="55" y2="52" stroke="#38bdf8" strokeWidth="2" />
          <line x1="100" y1="20" x2="145" y2="52" stroke="#38bdf8" strokeWidth="2" />
          <line x1="55" y1="52" x2="35" y2="76" stroke="#60a5fa" strokeWidth="1.5" />
          <line x1="55" y1="52" x2="75" y2="76" stroke="#60a5fa" strokeWidth="1.5" />
          <line x1="145" y1="52" x2="125" y2="76" stroke="#60a5fa" strokeWidth="1.5" />
          <line x1="145" y1="52" x2="165" y2="76" stroke="#60a5fa" strokeWidth="1.5" />
          <circle cx="100" cy="18" r="10" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
          <circle cx="55" cy="52" r="8.5" fill="#06b6d4" />
          <circle cx="145" cy="52" r="8.5" fill="#06b6d4" />
          {[35, 75, 125, 165].map((x) => (
            <circle key={x} cx={x} cy="76" r="5" fill="#3b82f6" />
          ))}
          <text x="100" y="21" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="bold">YOU</text>
          <text x="55" y="55" textAnchor="middle" fill="#04091a" fontSize="6.5" fontWeight="bold">L</text>
          <text x="145" y="55" textAnchor="middle" fill="#04091a" fontSize="6.5" fontWeight="bold">R</text>
        </svg>
      )}

      {type === "unilevel" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          {[28, 64, 100, 136, 172].map((x, idx) => (
            <g key={x}>
              <line x1="100" y1="18" x2={x} y2="56" stroke="#38bdf8" strokeWidth="1.6" />
              <circle cx={x} cy="58" r="8" fill="#06b6d4" />
              <text x={x} y="60.5" textAnchor="middle" fill="#04091a" fontSize="6" fontWeight="bold">
                L{idx + 1}
              </text>
            </g>
          ))}
          <circle cx="100" cy="18" r="10" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
          <text x="100" y="21" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="bold">TOP</text>
        </svg>
      )}

      {type === "matrix" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          {[50, 100, 150].map((x) => (
            <g key={x}>
              <line x1="100" y1="16" x2={x} y2="44" stroke="#38bdf8" strokeWidth="1.6" />
              <circle cx={x} cy="44" r="6.5" fill="#0ea5e9" />
              <line x1={x} y1="44" x2={x - 14} y2="72" stroke="#64748b" strokeWidth="1.2" />
              <line x1={x} y1="44" x2={x} y2="72" stroke="#64748b" strokeWidth="1.2" />
              <line x1={x} y1="44" x2={x + 14} y2="72" stroke="#64748b" strokeWidth="1.2" />
              <circle cx={x - 14} cy="72" r="4" fill="#22d3ee" />
              <circle cx={x} cy="72" r="4" fill="#22d3ee" />
              <circle cx={x + 14} cy="72" r="4" fill="#22d3ee" />
            </g>
          ))}
          <circle cx="100" cy="16" r="8.5" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
          <text x="100" y="19" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="bold">3x3</text>
        </svg>
      )}

      {type === "roi" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="roiFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="18,74 52,58 86,62 120,38 154,42 184,18 184,74" fill="url(#roiFill)" />
          <polyline fill="none" stroke="#22d3ee" strokeWidth="2.5" points="18,74 52,58 86,62 120,38 154,42 184,18" />
          {[18, 52, 86, 120, 154, 184].map((x, i) => {
            const ys = [74, 58, 62, 38, 42, 18];
            return <circle key={x} cx={x} cy={ys[i]} r="3.5" fill="#38bdf8" stroke="#fff" strokeWidth="1" />;
          })}
          <text x="24" y="22" fill="#67e8f9" fontSize="8" fontWeight="bold">PAYOUT SCHEDULE</text>
        </svg>
      )}

      {type === "product" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          <rect x="20" y="18" width="44" height="30" rx="6" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="78" y="18" width="44" height="30" rx="6" fill="#0e7490" stroke="#22d3ee" strokeWidth="1.5" />
          <rect x="136" y="18" width="44" height="30" rx="6" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.5" />
          <text x="42" y="36" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">STORE</text>
          <text x="100" y="36" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">BV / PV</text>
          <text x="158" y="36" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">PAYOUT</text>
          <line x1="64" y1="33" x2="78" y2="33" stroke="#22d3ee" strokeWidth="1.8" />
          <line x1="122" y1="33" x2="136" y2="33" stroke="#22d3ee" strokeWidth="1.8" />
          <rect x="44" y="60" width="112" height="16" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.2" />
          <text x="100" y="70.5" textAnchor="middle" fill="#6ee7b7" fontSize="6.5" fontWeight="bold">REPURCHASE + FRANCHISE</text>
        </svg>
      )}

      {type === "board" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          <rect x="18" y="16" width="50" height="58" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="76" y="16" width="50" height="58" rx="8" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.5" />
          <rect x="134" y="16" width="50" height="58" rx="8" fill="#1e3a8a" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="43" y="32" textAnchor="middle" fill="#93c5fd" fontSize="6.5" fontWeight="bold">BOARD 1</text>
          <text x="101" y="32" textAnchor="middle" fill="#93c5fd" fontSize="6.5" fontWeight="bold">BOARD 2</text>
          <text x="159" y="32" textAnchor="middle" fill="#67e8f9" fontSize="6.5" fontWeight="bold">CYCLE</text>
          <circle cx="43" cy="52" r="9" fill="#0284c7" />
          <circle cx="101" cy="52" r="9" fill="#2563eb" />
          <circle cx="159" cy="52" r="9" fill="#06b6d4" />
          <path d="M68 45 L76 45 M126 45 L134 45" stroke="#22d3ee" strokeWidth="2" />
        </svg>
      )}

      {type === "generation" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          {[
            { y: 12, w: 60, label: "GEN 1 • 10%", fill: "#2563eb" },
            { y: 31, w: 96, label: "GEN 2 • 6%", fill: "#0284c7" },
            { y: 50, w: 132, label: "GEN 3 • 4%", fill: "#0891b2" },
            { y: 69, w: 168, label: "GEN 4 • POOL", fill: "#0f766e" },
          ].map((row) => (
            <g key={row.label}>
              <rect x={(200 - row.w) / 2} y={row.y} width={row.w} height="14" rx="4" fill={row.fill} />
              <text x="100" y={row.y + 9.5} textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="bold">
                {row.label}
              </text>
            </g>
          ))}
        </svg>
      )}

      {type === "hybrid" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          <circle cx="60" cy="45" r="26" fill="#2563eb" fillOpacity="0.45" stroke="#60a5fa" strokeWidth="1.5" />
          <circle cx="100" cy="45" r="26" fill="#06b6d4" fillOpacity="0.4" stroke="#22d3ee" strokeWidth="1.5" />
          <circle cx="140" cy="45" r="26" fill="#7c3aed" fillOpacity="0.4" stroke="#a78bfa" strokeWidth="1.5" />
          <text x="52" y="47" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="bold">BINARY</text>
          <text x="100" y="47" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="bold">LEVEL</text>
          <text x="148" y="47" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="bold">POOL</text>
        </svg>
      )}

      {type === "crypto" && (
        <svg viewBox="0 0 200 90" className="relative h-full w-full" aria-hidden="true">
          <polygon points="100,14 134,34 134,58 100,78 66,58 66,34" fill="#1e3a8a" stroke="#22d3ee" strokeWidth="2" />
          <text x="100" y="44" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="bold">WEB3</text>
          <text x="100" y="55" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="bold">TOKEN / STAKE</text>
          <circle cx="32" cy="46" r="8" fill="#0ea5e9" />
          <circle cx="168" cy="46" r="8" fill="#6366f1" />
          <line x1="40" y1="46" x2="66" y2="46" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="134" y1="46" x2="160" y2="46" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      )}
    </div>
  );
}
