import type { MlmPlanCard } from "@/data/siteData";

export default function MlmPlanDiagram({
  type,
}: {
  type: MlmPlanCard["diagramType"];
}) {
  return (
    <div className="flex h-28 items-center justify-center rounded-xl border border-slate-800 bg-[#04091A] p-3">
      {type === "binary" && (
        <svg viewBox="0 0 180 80" className="h-full w-full" aria-hidden="true">
          <line x1="90" y1="20" x2="50" y2="52" stroke="#38bdf8" strokeWidth="2" />
          <line x1="90" y1="20" x2="130" y2="52" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="90" cy="18" r="10" fill="#2563eb" />
          <circle cx="50" cy="54" r="9" fill="#06b6d4" />
          <circle cx="130" cy="54" r="9" fill="#06b6d4" />
          <text x="90" y="21" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">YOU</text>
          <text x="50" y="57" textAnchor="middle" fill="#04091a" fontSize="7" fontWeight="bold">L</text>
          <text x="130" y="57" textAnchor="middle" fill="#04091a" fontSize="7" fontWeight="bold">R</text>
        </svg>
      )}
      {type === "unilevel" && (
        <svg viewBox="0 0 180 80" className="h-full w-full" aria-hidden="true">
          {[30, 60, 90, 120, 150].map((x) => (
            <g key={x}>
              <line x1="90" y1="18" x2={x} y2="54" stroke="#38bdf8" strokeWidth="1.5" />
              <circle cx={x} cy="56" r="7" fill="#06b6d4" />
            </g>
          ))}
          <circle cx="90" cy="16" r="9" fill="#2563eb" />
        </svg>
      )}
      {type === "matrix" && (
        <svg viewBox="0 0 180 80" className="h-full w-full" aria-hidden="true">
          {[45, 90, 135].map((x) => (
            <g key={x}>
              <line x1="90" y1="16" x2={x} y2="42" stroke="#38bdf8" strokeWidth="1.5" />
              <circle cx={x} cy="42" r="6" fill="#0ea5e9" />
              <line x1={x} y1="42" x2={x - 12} y2="66" stroke="#64748b" strokeWidth="1" />
              <line x1={x} y1="42" x2={x + 12} y2="66" stroke="#64748b" strokeWidth="1" />
              <circle cx={x - 12} cy="66" r="4" fill="#38bdf8" />
              <circle cx={x + 12} cy="66" r="4" fill="#38bdf8" />
            </g>
          ))}
          <circle cx="90" cy="16" r="8" fill="#2563eb" />
        </svg>
      )}
      {(type === "roi" || type === "crypto") && (
        <svg viewBox="0 0 180 80" className="h-full w-full" aria-hidden="true">
          <polyline
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2.5"
            points="15,62 45,48 75,52 105,30 135,34 165,14"
          />
          {[15, 45, 75, 105, 135, 165].map((x, i) => {
            const ys = [62, 48, 52, 30, 34, 14];
            return <circle key={x} cx={x} cy={ys[i]} r="3.5" fill="#38bdf8" />;
          })}
        </svg>
      )}
      {(type === "product" || type === "board" || type === "generation" || type === "hybrid") && (
        <svg viewBox="0 0 180 80" className="h-full w-full" aria-hidden="true">
          <rect x="20" y="14" width="38" height="22" rx="5" fill="#2563eb" />
          <rect x="71" y="14" width="38" height="22" rx="5" fill="#06b6d4" />
          <rect x="122" y="14" width="38" height="22" rx="5" fill="#3b82f6" />
          <line x1="58" y1="25" x2="71" y2="25" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="109" y1="25" x2="122" y2="25" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="45" y="48" width="90" height="18" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}
