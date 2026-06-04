"use client";

import { useState } from "react";
import Link from "next/link";

const LINKS = [
  { id: "solutions", label: "Solutions", href: "/solutions" },
  { id: "services",  label: "Services",  href: "/services"  },
  { id: "work",      label: "Results",   href: "/work"      },
  { id: "pricing",   label: "Pricing",   href: "/pricing"   },
  { id: "insights",  label: "Insights",  href: "/insights"  },
  { id: "about",     label: "About",     href: "/about"     },
];

export default function Navbar({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="topbar">
      {/* ─── Desktop bar ─── */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-4 max-w-[1440px] mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="font-mono font-semibold text-[13px] tracking-[0.08em] inline-flex items-center gap-2.5 text-fg"
        >
          <span className="logo-mark" />
          <span>agenticbuilders</span>
          <span className="text-fg-3 font-normal hidden sm:inline">/ studio</span>
        </Link>

        {/* Desktop nav links */}
        <div className="nav-links hidden lg:flex items-center gap-6 font-mono text-xs text-fg-2">
          {LINKS.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              className={"underline-anim" + (active === l.id ? " is-active text-accent" : "")}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-2.5">
          {/* Contact CTA — clearly a destination, not a nav link */}
          <Link
            href="/contact"
            className={`group inline-flex items-center gap-0 border font-mono text-[12px] transition-all hover:-translate-y-0.5 overflow-hidden ${
              active === "contact"
                ? "border-accent"
                : "border-line-2 hover:border-accent"
            }`}
          >
            <span className={`flex items-center gap-2 px-3.5 py-2.5 transition-colors ${
              active === "contact" ? "bg-accent/12 text-accent" : "bg-bg-2 text-fg group-hover:text-accent"
            }`}>
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Start a project
            </span>
            <span className="px-3 py-2.5 bg-bg-3 border-l border-line-2 text-[10px] text-fg-3 tracking-widest group-hover:text-accent group-hover:bg-accent/12 transition-colors">
              3 Q3 slots
            </span>
          </Link>

          <Link
            className="free-audit-btn font-mono text-xs bg-fg px-4 py-2.5 inline-flex items-center gap-2 hover:bg-accent transition-colors after:content-['→']"
            href="/free-audit"
          >
            Free audit
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2 text-fg-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-current transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-current transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-current transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* ─── Mobile menu ─── */}
      {open && (
        <div className="lg:hidden border-t border-line bg-bg-1 px-5 py-6 flex flex-col gap-1">
          {LINKS.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`font-mono text-sm py-3 border-b border-line flex items-center justify-between ${
                active === l.id ? "text-accent" : "text-fg-2"
              }`}
            >
              {l.label}
              <span className="text-fg-3">→</span>
            </Link>
          ))}
          {/* ── Mobile contact CTA — split label makes destination obvious ── */}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className={`mt-3 flex items-center overflow-hidden border font-mono text-[13px] transition-colors ${
              active === "contact"
                ? "border-accent"
                : "border-line-2 hover:border-accent"
            }`}
          >
            <span className={`flex items-center gap-2.5 flex-1 px-4 py-4 transition-colors ${
              active === "contact" ? "bg-accent/12 text-accent" : "bg-bg-2 text-fg"
            }`}>
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Start a project
            </span>
            <span className="px-4 py-4 bg-bg-3 border-l border-line-2 text-[11px] text-fg-3 tracking-widest whitespace-nowrap">
              3 Q3 slots →
            </span>
          </Link>
          <Link
            href="/free-audit"
            onClick={() => setOpen(false)}
            className="cta-primary mt-2 w-full justify-center"
          >
            <span>Free audit</span>
            <span className="arr">→</span>  
          </Link>
        </div>
      )}
    </nav>
  );
}
