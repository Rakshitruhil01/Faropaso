"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/brand";
import { Button } from "@/components/ui";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

export interface HeaderLink {
  label: string;
  href: string;
  sectionId: string | null;
}

const DESKTOP_QUERY = "(min-width: 48rem)";

export function HeaderClient({
  brand,
  links,
  cta,
}: {
  brand: string;
  links: HeaderLink[];
  cta: { label: string; href: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const listRef = useRef<HTMLUListElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Close when the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Scroll elevation (no layout reads) and IntersectionObserver active section spy.
  useEffect(() => {
    let lastScrolled = window.scrollY > 24;
    let lastY = window.scrollY;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setScrolled(lastScrolled);
    const onScroll = () => {
      const y = window.scrollY;
      const next = y > 24;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
      // Hide on scroll down, reveal on scroll up. Never hide while the menu is open or for reduced motion.
      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        lastY = y;
        setHidden(delta > 0 && y > 160 && !openRef.current && !reduce.matches);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    if (pathname !== "/" || typeof IntersectionObserver === "undefined") {
      setActive(null);
      return () => window.removeEventListener("scroll", onScroll);
    }

    const ids = links.map((l) => l.sectionId).filter((id): id is string => Boolean(id));
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        let current: string | null = null;
        for (const id of ids) {
          if (visible.has(id)) current = id;
        }
        setActive(current);
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [links, pathname]);

  // Slide the active underline (desktop) under the current link: transform only.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const place = () => {
      const el = list.querySelector<HTMLElement>("a[aria-current]");
      if (!el) {
        list.style.setProperty("--ind-o", "0");
        return;
      }
      list.style.setProperty("--ind-x", `${el.offsetLeft}px`);
      list.style.setProperty("--ind-w", String(el.offsetWidth / 100));
      list.style.setProperty("--ind-o", "1");
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active, pathname, links]);

  // Close the menu when the layout becomes the desktop one.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Open menu: move focus in, trap Tab, close on Escape or outside press.
  useEffect(() => {
    if (!open) return;
    navRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      const focusables = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.getClientRects().length > 0);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      } else if (!headerRef.current.contains(current)) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      data-scrolled={scrolled ? "true" : "false"}
      data-open={open ? "true" : "false"}
      data-hidden={hidden && !open ? "true" : "false"}
      onFocusCapture={() => setHidden(false)}
    >
      <div className={`container ${styles.inner}`}>
        <Link className={styles.wordmark} href="/" aria-label={`${brand} home`}>
          <BrandMark size={32} />
          <span>{brand}</span>
        </Link>
        <div className={styles.actions}>
          <ThemeToggle className={styles.themeDesktop} />
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.menuIcon} aria-hidden="true" />
            <span className={styles.menuLabel}>Menu</span>
          </button>
        </div>
        <nav ref={navRef} id="primary-nav" aria-label="Primary" className={styles.nav} onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}>
          <ul ref={listRef} className={styles.list}>
            {links.map((l) => {
              const isActive = l.sectionId !== null && active === l.sectionId;
              const isPage =
                l.sectionId === null &&
                (pathname === l.href || (l.href !== "/" && pathname.startsWith(`${l.href}/`)));
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={isActive || isPage ? styles.current : undefined}
                    aria-current={isPage ? "page" : isActive ? "location" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
            <li className={styles.indicatorItem} aria-hidden="true"><span className={styles.indicator} /></li>
          </ul>
          <Button className={styles.cta} href={cta.href}>{cta.label}</Button>
          <div className={styles.themeMobile}>
            <span className={styles.themeLabel}>Colour theme</span>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
