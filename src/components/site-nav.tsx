"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

export function SiteNav({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  const movePill = useCallback((link?: HTMLElement | null) => {
    if (!pill.current) return;
    pill.current.style.opacity = link ? "1" : "0";
    if (!link) return;
    pill.current.style.width = `${link.offsetWidth + 16}px`;
    pill.current.style.transform = `translateX(${link.offsetLeft - 8}px)`;
  }, []);

  const rest = useCallback(() => {
    movePill(nav.current?.querySelector<HTMLElement>("[aria-current]"));
  }, [movePill]);

  // The observer also fires once on start, and again when the font loads.
  useEffect(() => {
    if (!nav.current) return;
    const observer = new ResizeObserver(rest);
    observer.observe(nav.current);
    return () => observer.disconnect();
  }, [rest, pathname]);

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className="relative mt-3 flex w-fit gap-6 text-[0.875em] leading-[24.5px] text-soft sm:mt-0 sm:gap-5"
    >
      <span
        ref={pill}
        aria-hidden
        className="absolute -top-1 left-0 h-[33px] rounded-full bg-pill opacity-0 transition-[transform,width,opacity] duration-200 ease-out motion-reduce:transition-none"
      />
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={
            pathname === href
              ? "page"
              : pathname.startsWith(`${href}/`)
                ? "true"
                : undefined
          }
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") movePill(event.currentTarget);
          }}
          onPointerLeave={rest}
          className="relative transition-colors duration-150 hover:text-foreground aria-[current]:text-foreground"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
