"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));

    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition",
        scrolled ? "border-white/12 bg-[#070708]/82 backdrop-blur-xl" : "border-transparent bg-transparent"
      )}
    >
      <nav className="section-shell flex h-16 items-center justify-between" aria-label="Primary">
        <Link href="#home" className="group inline-flex items-center gap-3 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/16 bg-white/[0.06] text-xs">
            {profile.shortName}
          </span>
          <span className="hidden text-sm tracking-wide text-white/78 sm:inline">{profile.name}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm transition focus:outline-none focus:ring-2 focus:ring-[#58a6ff]",
                active === item.href.slice(1)
                  ? "bg-white text-black"
                  : "text-white/62 hover:bg-white/[0.07] hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/14 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-white/10 bg-[#070708]/96 px-4 py-3 backdrop-blur-xl lg:hidden">
          <div className="grid gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-[8px] px-3 py-3 text-sm",
                  active === item.href.slice(1) ? "bg-white text-black" : "text-white/72"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
