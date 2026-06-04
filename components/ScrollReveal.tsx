"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    document.body.classList.add("page-enter");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(".reveal, .reveal-stagger").forEach((el) =>
        el.classList.add("in")
      );
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    const watch = () => {
      document.querySelectorAll<HTMLElement>(".reveal:not([data-rev]), .reveal-stagger:not([data-rev])").forEach((el) => {
        el.setAttribute("data-rev", "1");
        io.observe(el);
      });
    };

    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    // Smooth anchor scroll
    const handleClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id) return;
      const t = document.getElementById(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", handleClick);

    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
