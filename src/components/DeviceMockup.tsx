import type { MockupKind } from "@/data/siteData";

export default function DeviceMockup({
  kind,
  title,
}: {
  kind: MockupKind;
  title: string;
}) {
  return (
    <div className="relative flex items-end justify-center pt-2">
      {/* Laptop Frame */}
      <div className="w-full max-w-[340px] rounded-t-2xl border border-slate-700 bg-[#0A1128] p-2.5 shadow-2xl">
        <div className="mb-2 flex items-center justify-between px-1">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <span className="truncate text-[9px] font-semibold text-slate-400">
            {title}
          </span>
        </div>

        {/* Laptop Screen Content */}
        <div className="h-36 overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-[#060D24] via-[#0B1739] to-[#111C44] p-3 text-white">
          {(kind === "mlm-dashboard" ||
            kind === "binary-unilevel" ||
            kind === "matrix-mlm") && (
            <div className="flex h-full flex-col justify-between">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-blue-500/15 p-1.5">
                  <p className="text-[8px] text-cyan-300">Active Nodes</p>
                  <p className="text-xs font-extrabold">4,820</p>
                </div>
                <div className="rounded-lg bg-cyan-500/15 p-1.5">
                  <p className="text-[8px] text-cyan-300">E-Wallet</p>
                  <p className="text-xs font-extrabold">₹12.4L</p>
                </div>
                <div className="rounded-lg bg-purple-500/15 p-1.5">
                  <p className="text-[8px] text-purple-300">Payouts</p>
                  <p className="text-xs font-extrabold">99.9%</p>
                </div>
              </div>
              {/* Genealogy Tree Visual */}
              <div className="flex flex-col items-center gap-1.5">
                <span className="rounded-md bg-cyan-500 px-2 py-0.5 text-[8px] font-bold text-slate-950">
                  Root Sponsor
                </span>
                <div className="flex gap-6">
                  <span className="rounded bg-blue-600/60 px-2 py-0.5 text-[8px]">
                    Left Leg
                  </span>
                  <span className="rounded bg-purple-600/60 px-2 py-0.5 text-[8px]">
                    Right Leg
                  </span>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      className="h-2.5 w-6 rounded bg-slate-700/90"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {kind === "crypto-exchange" && (
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-[9px]">
                <span className="font-bold text-cyan-300">BTC / USDT</span>
                <span className="font-bold text-emerald-400">+4.82%</span>
              </div>
              <div className="flex items-end gap-1.5 pt-2">
                {[35, 52, 48, 70, 62, 85, 78, 94].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h * 0.65}px` }}
                    className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-cyan-400"
                  />
                ))}
              </div>
              <div className="flex justify-between text-[8px] text-slate-400">
                <span>Spot Orderbook</span>
                <span>Staking APY 18%</span>
              </div>
            </div>
          )}

          {kind === "gaming-betting" && (
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-[9px]">
                <span className="font-bold text-purple-300">LIVE ARENA</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
                  4P Match
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-purple-500/30 bg-purple-500/15 p-2 text-[9px]">
                  <p className="font-bold">Ludo Pro Room</p>
                  <p className="text-slate-300">Instant Wallet</p>
                </div>
                <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/15 p-2 text-[9px]">
                  <p className="font-bold">Live Odds Engine</p>
                  <p className="text-slate-300">Compliant Mode</p>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
              </div>
            </div>
          )}

          {(kind === "ai-automation" ||
            kind === "roi-dashboard" ||
            kind === "product-mlm" ||
            kind === "ecommerce" ||
            kind === "website" ||
            kind === "mobile-app") && (
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-[9px]">
                <span className="font-bold text-cyan-300">
                  {kind === "ai-automation"
                    ? "AI WORKFLOW ENGINE"
                    : kind === "roi-dashboard"
                    ? "ROI PAYOUT ENGINE"
                    : "COMMERCE & SYSTEM"}
                </span>
                <span className="text-emerald-400">● Active</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-white/10 p-2">
                  <p className="text-[8px] text-slate-300">Throughput</p>
                  <p className="text-xs font-extrabold text-cyan-300">99.4%</p>
                </div>
                <div className="rounded-lg bg-white/10 p-2">
                  <p className="text-[8px] text-slate-300">Automation</p>
                  <p className="text-xs font-extrabold text-blue-300">24/7</p>
                </div>
                <div className="rounded-lg bg-white/10 p-2">
                  <p className="text-[8px] text-slate-300">Scale</p>
                  <p className="text-xs font-extrabold text-purple-300">10x</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 flex-1 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500" />
                <span className="text-[8px] font-bold text-cyan-300">LIVE</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlapping Mobile Frame */}
      <div className="-ml-8 mb-1 hidden w-20 shrink-0 rounded-2xl border border-slate-600 bg-[#050B1E] p-1.5 shadow-2xl sm:block">
        <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-slate-700" />
        <div className="space-y-1.5 rounded-xl bg-gradient-to-b from-blue-950 to-slate-950 p-2 text-white">
          <div className="h-2 w-10 rounded bg-cyan-400/80" />
          <div className="h-7 rounded-lg bg-white/10" />
          <div className="h-7 rounded-lg bg-blue-500/20" />
          <div className="h-4 rounded-md bg-gradient-to-r from-blue-500 to-cyan-400" />
        </div>
      </div>
    </div>
  );
}
