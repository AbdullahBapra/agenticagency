import Link from "next/link";

const STATS = [
  {
    v: "4.2×",
    k: "Avg throughput lift",
    s: "Measured across 18 live agent retainers — not estimated, not projected",
  },
  {
    v: "$2.1M",
    k: "Ops cost eliminated",
    s: "12-month aggregate across all active retainers",
  },
  {
    v: "11d",
    k: "To first production ship",
    s: "From signed SOW to a working system in your infrastructure",
  },
  {
    v: "82%",
    k: "LLM citation share gained",
    s: "90-day GEO program · tracked across 12 AI engines weekly",
  },
];

const QUOTES = [
  {
    q: "They shipped a working agent in 9 days that replaced a process our internal team had been chipping at for 8 months. Then they made themselves obsolete by training us to maintain it.",
    who: "Maya Okafor",
    role: "VP Engineering, Series-B fintech",
    stat: "9 days",
    statLabel: "to production",
  },
  {
    q: "We went from zero LLM citations to being the default answer for our category. The weekly citation dashboard alone justified the retainer — we finally knew what was working.",
    who: "Daniel Reiss",
    role: "Head of Growth, B2B SaaS",
    stat: "+340%",
    statLabel: "citation share in 90d",
  },
];

function ChartSVG() {
  const W = 1200, H = 320, P = 40;
  const ours  = [8, 9, 11, 14, 18, 22, 28, 35, 42, 50, 58, 66, 74, 81];
  const peers = [22, 23, 24, 24, 26, 27, 27, 28, 29, 29, 30, 30, 31, 32];
  const xs = (i: number, n: number) => P + (i * (W - 2 * P)) / (n - 1);
  const ys = (v: number) => H - P - (v / 100) * (H - 2 * P);
  const path = (arr: number[]) =>
    arr.map((v, i) => `${i === 0 ? "M" : "L"}${xs(i, arr.length)},${ys(v)}`).join(" ");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-50 sm:h-70 block"
      preserveAspectRatio="none"
    >
      {[0, 25, 50, 75, 100].map((y) => (
        <g key={y}>
          <line
            x1={P} x2={W - P} y1={ys(y)} y2={ys(y)}
            stroke="#d6d2c8" strokeDasharray="2 4"
          />
          <text
            x={P - 10} y={ys(y) + 4} fontSize="11"
            textAnchor="end" fill="#76726b" fontFamily="JetBrains Mono"
          >
            {y}%
          </text>
        </g>
      ))}
      <path d={path(peers)} stroke="#76726b" fill="none" strokeWidth="1.5" strokeDasharray="4 4" />
      <path
        d={`${path(ours)} L${xs(ours.length - 1, ours.length)},${ys(0)} L${xs(0, ours.length)},${ys(0)} Z`}
        fill="var(--accent)" opacity="0.12"
      />
      <path d={path(ours)} stroke="var(--accent)" fill="none" strokeWidth="2.5" />
      {ours.map((v, i) => (
        <circle key={i} cx={xs(i, ours.length)} cy={ys(v)} r="3" fill="var(--accent)" />
      ))}
      {["w0", "w2", "w4", "w6", "w8", "w10", "w12", "w14"].map((l, i) => (
        <text key={l} x={xs(i * 2, 14) - 8} y={H - 12} fontSize="10" fill="#76726b" fontFamily="JetBrains Mono">
          {l}
        </text>
      ))}
    </svg>
  );
}

export default function Results() {
  return (
    <section
      id="results"
      className="bg-light-bg text-light-fg border-t border-b border-line py-24 sm:py-32 relative"
    >
      {/* light grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right,rgba(0,0,0,0.04) 1px,transparent 1px),linear-gradient(to bottom,rgba(0,0,0,0.04) 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="wrap relative">

        {/* ── Header ── */}
        <div className="max-w-2xl mb-16 reveal">
          <span className="eyebrow eyebrow-light">[ §04 — RESULTS ]</span>
          <h2 className="section-title mt-3" style={{ color: "var(--light-fg)" }}>
            Outcomes, not <em className="ital" style={{ color: "#c45a0a" }}>outputs.</em>
          </h2>
          <p className="text-[#4a4742] text-[17px] max-w-xl leading-relaxed mt-4">
            Every engagement runs on a shared dashboard. You see the same numbers we see — in real time,
            not in a slide deck at the end of the quarter. Fees scale with realized impact.
            Numbers below are 12-month aggregates across all retainers.
          </p>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#d6d2c8] mb-20 reveal-stagger">
          {STATS.map((s, i) => (
            <div
              key={i}
              className={`py-9 pr-7 ${
                i === 0 || i === 2
                  ? "border-r border-[#d6d2c8]"
                  : i === 1
                  ? "lg:border-r lg:border-[#d6d2c8]"
                  : ""
              }`}
            >
              <div className="font-serif text-[60px] sm:text-[72px] leading-none tracking-[-0.03em] text-light-fg mb-3">
                {s.v}
              </div>
              <div className="font-mono text-[11px] tracking-widest uppercase text-light-fg mb-2">
                {s.k}
              </div>
              <div className="text-[13px] text-[#5a564d] leading-relaxed max-w-[220px]">{s.s}</div>
            </div>
          ))}
        </div>

        {/* ── Chart ── */}
        <div className="bg-white border border-[#d6d2c8] p-6 sm:p-8 mb-20 reveal">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6">
            <div>
              <div className="font-mono text-[11px] tracking-widest text-[#76726b] uppercase mb-2">
                CITATION_SHARE_OVER_TIME · sample GEO retainer client
              </div>
              <div className="font-serif text-2xl sm:text-[30px] leading-tight max-w-md">
                From invisible to default answer in 14 weeks.
              </div>
            </div>
            <div className="flex gap-5 font-mono text-[11px] text-[#5a564d] shrink-0">
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-3 h-0.5 bg-accent align-middle" />
                agenticbuilders client
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-3 h-0.5 bg-fg-3 align-middle" />
                category average
              </span>
            </div>
          </div>
          <ChartSVG />
        </div>

        {/* ── Quotes ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 reveal-stagger mb-20">
          {QUOTES.map((q, i) => (
            <figure key={i} className="m-0 pt-7 border-t border-[#1a1a1a]">
              <div className="flex items-baseline gap-3 mb-5">
                <span className="font-serif text-[42px] leading-none tracking-tight text-light-fg">
                  {q.stat}
                </span>
                <span className="font-mono text-[11px] text-fg-3 tracking-[0.12em] uppercase">
                  {q.statLabel}
                </span>
              </div>
              <blockquote className="font-serif text-lg sm:text-xl leading-snug tracking-tight mb-5 text-light-fg">
                &ldquo;{q.q}&rdquo;
              </blockquote>
              <figcaption className="flex flex-wrap gap-2 items-baseline">
                <span className="font-medium text-light-fg text-sm">{q.who}</span>
                <span className="font-mono text-[11px] text-[#5a564d]">— {q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* ── Conversion hook ── */}
        <div className="reveal border border-[#1a1a1a] bg-[#1a1a1a] p-8 sm:p-10 flex flex-col sm:flex-row gap-8 sm:gap-12 items-start sm:items-center justify-between">
          <div className="max-w-lg">
            <div className="font-mono text-[10px] text-accent tracking-[0.2em] mb-3">
              [ START HERE ]
            </div>
            <p className="font-serif text-[clamp(20px,2.6vw,30px)] leading-[1.2] text-fg tracking-tight">
              Every engagement starts with a free audit. We tell you what&apos;s possible,
              what we&apos;d measure, and what it&apos;s worth.{" "}
              <em className="ital" style={{ color: "#ff7a1a" }}>No commitment.</em>
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <Link className="cta-primary" href="/free-audit">
              <span>Get a free audit</span>
              <span className="arr">→</span>
            </Link>
            <Link
              href="/work"
              className="font-mono text-[12px] text-fg-3 hover:text-fg transition-colors text-center"
            >
              See client work →
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
