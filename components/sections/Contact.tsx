import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";
import { contactLinks, profile } from "@/data/profile";

export function Contact() {
  return (
    <SectionReveal id="contact" className="section-shell pb-24 pt-12 md:pb-32">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 text-balance text-5xl font-semibold leading-[0.98] md:text-7xl">
            Let&apos;s talk about finance, strategy, music, or interesting ideas.
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/62">{profile.availability}</p>
        </div>
        <div className="grid content-start gap-3">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center justify-between gap-4 border border-white/12 bg-white/[0.035] px-5 py-4 transition hover:border-[#58a6ff]/60 hover:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-[#58a6ff]"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-black transition group-hover:bg-[#58a6ff]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-white/45">{item.label}</span>
                    <span className="block truncate text-white/82">{item.value}</span>
                  </span>
                </span>
                <span aria-hidden className="text-white/35 transition group-hover:text-white">
                  ↗
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </SectionReveal>
  );
}
