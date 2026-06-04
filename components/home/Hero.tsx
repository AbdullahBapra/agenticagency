"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const LINES = [
  { t:'$ agent run --task "qualify new lead"', cls:"cmd",  d:0 },
  { t:"◇ planning · 4 steps queued",           cls:"plan", d:600 },
  { t:"  ↳ pull intake form + enrichment",      cls:"sub",  d:900 },
  { t:"  ↳ score against ICP rubric",           cls:"sub",  d:1200 },
  { t:"  ↳ draft WhatsApp follow-up",           cls:"sub",  d:1500 },
  { t:"  ↳ book intro on calendar",             cls:"sub",  d:1800 },
  { t:"◆ executing step 1/4 ▓▓▓▓▓▓░░░░ 64%",  cls:"exec", d:2400, replace:true },
  { t:"◆ executing step 1/4 ▓▓▓▓▓▓▓▓▓▓ done", cls:"ok",   d:3200, replace:true },
  { t:"◆ executing step 2/4 ▓▓▓▓▓▓░░░░ 60%",  cls:"exec", d:3700 },
  { t:"◆ executing step 2/4 ▓▓▓▓▓▓▓▓▓▓ done", cls:"ok",   d:4300, replace:true },
  { t:"⚑ lead scored 86/100 · ICP match",      cls:"warn", d:4700 },
  { t:"⚑ WhatsApp sent · meeting booked thu",  cls:"pr",   d:5200 },
  { t:"✓ task complete · 38s · $0.04",         cls:"done", d:5800 },
];

const CLS: Record<string,string> = {
  cmd:"text-fg", plan:"text-accent", sub:"text-fg-3 pl-1",
  exec:"text-fg-2", ok:"text-green", warn:"text-yellow",
  pr:"text-blue", done:"text-accent pt-1.5 border-t border-dashed border-line-2 mt-2",
};

function AgentTerminal() {
  const [shown, setShown] = useState<typeof LINES>([]);
  const [tick, setTick] = useState(0);

  useEffect(()=>{
    const timers = LINES.map(ln=>setTimeout(()=>{
      setShown(prev=>{
        if(ln.replace&&prev.length){const c=[...prev];c[c.length-1]=ln;return c;}
        return [...prev,ln];
      });
    }, ln.d));
    const reset = setTimeout(()=>{ setShown([]); setTick(t=>t+1); }, 8000);
    return ()=>{ timers.forEach(clearTimeout); clearTimeout(reset); };
  },[tick]);

  return (
    <div className="bg-linear-to-b from-[#131313] to-[#0d0d0d] border border-line-2 rounded-md overflow-hidden font-mono text-[12.5px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6),0_0_80px_-10px_rgba(255,122,26,0.12)] relative">
      <div className="absolute inset-0 bg-linear-to-b from-white/[0.02] to-transparent pointer-events-none"/>
      {/* Bar */}
      <div className="flex items-center gap-3.5 px-3.5 py-3 border-b border-line bg-bg">
        <div className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-line-2"/><span className="w-2 h-2 rounded-full bg-line-2"/><span className="w-2 h-2 rounded-full bg-line-2"/>
        </div>
        <span className="text-fg-2 text-[11px] tracking-[0.04em]">agent · session_a83f · live</span>
        <div className="ml-auto flex gap-1.5 text-fg-3 text-[10.5px]"><span>tokens 12.4k</span><span>·</span><span>ctx 84%</span></div>
      </div>
      {/* Body */}
      <div className="p-4.5 min-h-[360px] leading-[1.85] text-fg-2">
        {shown.map((l,i)=>(
          <div key={i} className={`term-line ${CLS[l.cls]||""}`}>{l.t}</div>
        ))}
        <div className="inline-block"><span className="caret">▌</span></div>
      </div>
      {/* Footer */}
      <div className="flex gap-4 px-3.5 py-2.5 border-t border-line text-fg-3 text-[10.5px] bg-[#080808]">
        <span><span className="status-dot"/>agent_v3.2</span>
        <span>tools: 14</span><span>memory: warm</span>
        <span className="ml-auto">K↑ to interrupt</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      <div className="grid-bg"/>
      <div className="hero-glow"/>

      <div className="wrap relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-start pt-8 lg:pt-14">
          {/* Left */}
          <div className="pt-4 lg:pt-5">
            <span className="eyebrow">[ AI OPERATIONAL SYSTEMS — REMOTE / GLOBAL ]</span>
            <h1 className="font-serif font-normal leading-[0.95] tracking-[-0.025em] mt-5 mb-7 text-[clamp(52px,7.6vw,112px)]">
              <span className="block">We engineer</span>
              <span className="block"><em className="ital">AI systems</em></span>
              <span className="block">that replace work.</span>
            </h1>
            <p className="text-fg-2 text-[17px] leading-[1.55] max-w-[480px] mb-9">
              An operations-grade AI studio for teams who&apos;d rather <span className="text-fg">deploy</span> than deliberate.
              Voice, automation, agents, RAG, and reporting — composed into one{" "}
              <span className="font-mono text-[11px] px-1.5 py-0.5 border border-line-2 rounded-sm bg-bg-2 text-fg">unified</span>{" "}
              <span className="font-mono text-[11px] px-1.5 py-0.5 border border-line-2 rounded-sm bg-bg-2 text-fg">operating layer</span>{" "}
              for your business.
            </p>
            <div className="flex flex-wrap items-center gap-5 mb-14">
              <Link className="cta-primary" href="/free-audit">
                <span>Get a free audit</span><span className="arr">→</span>
              </Link>
              <Link href="/services" className="font-mono text-xs text-fg-2 hover:text-fg transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent inline-block"/>Browse services
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-b border-line py-5 gap-3">
              {[{k:"CLIENTS_SHIPPED",v:"42",sup:"+"},{k:"AGENTS_LIVE",v:"128"},{k:"AVG_TIME_TO_SHIP",v:"19",sup:"d"},{k:"RETAINER_NPS",v:"71"}].map((m,i)=>(
                <div key={i} className={`pr-4 ${i===0?"":i===2?"sm:border-l sm:border-line sm:pl-5":"border-l border-line pl-5"}`}>
                  <div className="font-mono text-[10px] tracking-widest text-fg-3 uppercase mb-2">{m.k}</div>
                  <div className="font-serif text-[36px] leading-none text-fg">
                    {m.v}{m.sup&&<span className="text-[16px] align-super text-accent ml-0.5">{m.sup}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal */}
          <div className="relative">
            <AgentTerminal/>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-7 left-8 font-mono text-[10px] text-fg-3 flex flex-col items-center gap-2 tracking-[0.15em] uppercase hidden sm:flex">
        <span>scroll</span>
        <span className="w-px h-9 bg-linear-to-b from-fg-3 to-transparent" style={{animation:"scrollCue 2s ease-in-out infinite"}}/>
      </div>
    </section>
  );
}
