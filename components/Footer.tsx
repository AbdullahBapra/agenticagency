import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 pb-14 border-b border-line">
          {/* Brand */}
          <div className="foot-brand">
            <span className="logo-mark big" />
            <div>
              <div className="foot-name">agenticbuilders</div>
              <div className="foot-tag">// AI operational systems for modern businesses</div>
            </div>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-2.5">
              <div className="foot-h">// services</div>
              <Link href="/services#voice"       className="text-fg-2 text-sm hover:text-accent transition-colors">AI Voice Agents</Link>
              <Link href="/services#automation"  className="text-fg-2 text-sm hover:text-accent transition-colors">Automation Systems</Link>
              <Link href="/services#agents"      className="text-fg-2 text-sm hover:text-accent transition-colors">Custom AI Agents</Link>
              <Link href="/services#rag"         className="text-fg-2 text-sm hover:text-accent transition-colors">RAG Systems</Link>
              <Link href="/services#growth"      className="text-fg-2 text-sm hover:text-accent transition-colors">AI Growth Systems</Link>
              <Link href="/services#bi"          className="text-fg-2 text-sm hover:text-accent transition-colors">BI &amp; Reporting</Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="foot-h">// solutions</div>
              <Link href="/solutions" className="text-fg-2 text-sm hover:text-accent transition-colors">Operations Automation</Link>
              <Link href="/solutions" className="text-fg-2 text-sm hover:text-accent transition-colors">Sales Automation</Link>
              <Link href="/solutions" className="text-fg-2 text-sm hover:text-accent transition-colors">Support Automation</Link>
              <Link href="/solutions" className="text-fg-2 text-sm hover:text-accent transition-colors">Onboarding Automation</Link>
              <Link href="/solutions" className="text-fg-2 text-sm hover:text-accent transition-colors">E-commerce Automation</Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="foot-h">// studio</div>
              <Link href="/about"      className="text-fg-2 text-sm hover:text-accent transition-colors">About</Link>
              <Link href="/work"       className="text-fg-2 text-sm hover:text-accent transition-colors">Results</Link>
              <Link href="/pricing"    className="text-fg-2 text-sm hover:text-accent transition-colors">Pricing</Link>
              <Link href="/insights"   className="text-fg-2 text-sm hover:text-accent transition-colors">Insights</Link>
              <Link href="/contact"    className="text-fg-2 text-sm hover:text-accent transition-colors">Contact</Link>
              <Link href="/free-audit" className="text-fg-2 text-sm hover:text-accent transition-colors">Free audit</Link>
            </div>
          </div>
        </div>

        {/* Big word */}
        <div className="foot-bigword">agenticbuilders</div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 pt-7 border-t border-line font-mono text-[11px] text-fg-3 tracking-[0.04em]">
          <span>© 2026 agenticbuilders studio</span>
          <span className="hidden sm:block">incorporated in delaware · operating remote-first</span>
          <span>v3.2 · last shipped 4h ago</span>
        </div>
      </div>
    </footer>
  );
}
