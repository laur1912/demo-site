"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Scroll reveal, "On this page" scroll spy, and the floating CTA.
// Ported from the inline script in the Divi export.
export default function PageEffects({ ctaHref }: { ctaHref: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const showFloat = scrolled && !footerVisible;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Hide the floating CTA once the site footer scrolls into view so it never covers it.
    const footer = document.querySelector("footer");
    let footerIo: IntersectionObserver | undefined;
    if (footer && "IntersectionObserver" in window) {
      footerIo = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
      footerIo.observe(footer);
    }

    const reveals = document.querySelectorAll<HTMLElement>(".dct-reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | undefined;
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("dct-in"));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("dct-in");
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08 },
      );
      reveals.forEach((el) => io!.observe(el));
    }

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".dcc-toc a"));
    let spy: IntersectionObserver | undefined;
    if (links.length && "IntersectionObserver" in window) {
      spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            links.forEach((a) => a.classList.toggle("dcc-on", a.getAttribute("href") === `#${e.target.id}`));
          });
        },
        { rootMargin: "-35% 0px -60% 0px" },
      );
      links.forEach((a) => {
        const target = document.getElementById(a.getAttribute("href")!.slice(1));
        if (target) spy!.observe(target);
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
      spy?.disconnect();
      footerIo?.disconnect();
    };
  }, []);

  return (
    <Link className={`dcc-float${showFloat ? " dcc-show" : ""}`} href={ctaHref} aria-hidden={!showFloat} tabIndex={showFloat ? 0 : -1}>
      Reach Out Now
    </Link>
  );
}
