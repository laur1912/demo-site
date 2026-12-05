"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { hasChildren, isActive, mainNav, practice, primaryCta } from "@/lib/site-nav";
import styles from "./site-chrome.module.css";

export function MainNav() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Close everything when the route changes.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close on Escape or a click outside the menu.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  // Stop the page scrolling behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div ref={navRef} className={styles.navArea}>
      <nav aria-label="Main" className={styles.desktopNav}>
        <ul className={styles.navList}>
          {mainNav.map((item) => {
            if (!hasChildren(item)) {
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={styles.navLink}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }
            const id = `menu-${item.label.toLowerCase().replace(/\W+/g, "-")}`;
            const open = openMenu === item.label;
            const current = item.children.some((c) => isActive(pathname, c.href));
            return (
              <li
                key={item.label}
                className={styles.hasMenu}
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu((m) => (m === item.label ? null : m))}
              >
                <button
                  type="button"
                  className={`${styles.navLink} ${current ? styles.navCurrent : ""}`}
                  aria-expanded={open}
                  aria-controls={id}
                  onClick={() => setOpenMenu(open ? null : item.label)}
                >
                  {item.label}
                  <Chevron />
                </button>
                <div id={id} className={styles.dropdown} hidden={!open}>
                  <ul>
                    {item.children.map((c) => (
                      <li key={c.href + c.label}>
                        <Link
                          href={c.href}
                          className={styles.dropLink}
                          aria-current={pathname === c.href ? "page" : undefined}
                        >
                          <span className={styles.dropLabel}>{c.label}</span>
                          {c.description ? <span className={styles.dropDesc}>{c.description}</span> : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        className={styles.burger}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        onClick={() => setMobileOpen((o) => !o)}
      >
        <span className={styles.srOnly}>{mobileOpen ? "Close menu" : "Open menu"}</span>
        <span className={styles.burgerBars} data-open={mobileOpen} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div id="mobile-menu" className={styles.mobilePanel} hidden={!mobileOpen}>
        <nav aria-label="Main mobile">
          <ul className={styles.mobileList}>
            {mainNav.map((item) =>
              hasChildren(item) ? (
                <li key={item.label}>
                  <details className={styles.mobileGroup} open={item.children.some((c) => isActive(pathname, c.href))}>
                    <summary>
                      {item.label}
                      <Chevron />
                    </summary>
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href + c.label}>
                          <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={styles.mobileTop}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className={styles.mobileActions}>
            <Link href={primaryCta.href} className={styles.cta}>
              {primaryCta.label}
            </Link>
            <a href={practice.phoneHref} className={styles.mobilePhone}>
              Call {practice.phone}
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}

function Chevron() {
  return (
    <svg className={styles.chevron} viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
