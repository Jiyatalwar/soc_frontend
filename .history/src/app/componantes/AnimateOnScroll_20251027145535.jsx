"use client";
import { useEffect } from "react";

export default function AnimateOnScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const elements = Array.from(document.querySelectorAll("[data-animate]"));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (!entry.isIntersecting) return;
          const cls = el.dataset.animate;
          if (cls) el.classList.add(cls);
          // mark as animated (optional hook for CSS)
          el.classList.add("is-animated");
          obs.unobserve(el);
        });
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
