const ITEMS = [
  "OPENAI","ANTHROPIC","LANGGRAPH","PINECONE",
  "NEXT.JS","SUPABASE","TEMPORAL","BROWSERBASE",
  "POSTHOG","VERCEL","INNGEST","MODAL",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="border-t border-b border-line bg-bg-1 overflow-hidden relative">
      {/* fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-bg-1 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-bg-1 to-transparent z-10 pointer-events-none" />

      <div
        className="flex gap-12 py-5 w-max"
        style={{ animation: "mq 32s linear infinite" }}
      >
        {row.map((x, i) => (
          <div key={i} className="inline-flex items-center gap-3.5 font-mono text-[13px] text-fg-2 tracking-[0.12em] whitespace-nowrap">
            <span className="w-1 h-1 bg-accent inline-block" />
            <span>{x}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
