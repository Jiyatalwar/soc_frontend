"use client";
import { useEffect } from "react";

export default function AnimateOnScroll() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-animate]'));
    if (!elements.length) return;

    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        const el = entry.target;
        const cls = el.dataset.animate; // class to add
        if (entry.isIntersecting) {
          if (cls) el.classList.add(cls);
          // add a marker class so styles relying on presence can work
          el.classList.add("is-animated");
          obs.unobserve(el); // animate once
        }
      });
    }, observerOptions);

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
