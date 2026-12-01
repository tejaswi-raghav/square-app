"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav } from "@/content/site";
import { Magnetic } from "./ui/Magnetic";

export function SiteHeader() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    setLastPath(path);
    setOpen(false);
  }

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const isCurrent = (href: string) => (path === href || path?.startsWith(href + "/") ? "page" : undefined);

  return (
    <>
      <header className="hdr" data-scrolled={scrolled || open} style={open ? { color: "var(--claro)" } : undefined}>
        <div className="wrap hdr__bar">
          <Link href="/" className="wordmark" aria-label="वि, V by square. Home">
            <span lang="hi" className="vi wordmark__vi" aria-hidden>
              <span className="vi__glyph">वि</span>
            </span>
            <span className="wordmark__by" aria-hidden>V by square.</span>
          </Link>
          <nav aria-label="Main">
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={isCurrent(n.href)}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hdr__cta">
            <Magnetic>
              <Link href="/#updates" className="btn btn--solid">
                research updates
              </Link>
            </Magnetic>
            <button
              className="menu-btn"
              aria-expanded={open}
              aria-controls="drawer"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              style={open ? { borderColor: "var(--claro)" } : undefined}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="drawer"
            className="drawer"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.1, 1] }}
          >
            <nav aria-label="Menu">
              <ul>
                {[...nav, { href: "/faq", label: "faq" }, { href: "/contact", label: "contact" }].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={isCurrent(n.href)}>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Link href="/#updates" className="btn" style={{ alignSelf: "flex-start", color: "var(--claro)", borderColor: "var(--claro)" }}>
              research updates
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
