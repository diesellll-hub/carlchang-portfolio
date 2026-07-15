import { SectionReveal } from "@/components/SectionReveal";
import { experiences } from "@/data/profile";

export function Experience() {
  return (
    <SectionReveal id="experience" className="border-y border-white/10 py-24 md:py-32">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Experience</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight md:text-6xl">
            Work, leadership, and campus building.
          </h2>
        </div>
        <div className="mt-14 grid gap-0 border-t border-white/12">
          {experiences.map((item) => {
            const Icon = item.icon;
            return (
              <article key={`${item.organization}-${item.role}`} className="grid gap-6 border-b border-white/12 py-8 md:grid-cols-[0.34fr_0.66fr]">
                <div>
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-white text-black">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm text-white/46">{item.dates}</p>
                  <p className="mt-1 text-sm text-white/46">{item.location}</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">{item.organization}</h3>
                  <p className="mt-1 text-[#58a6ff]">{item.role}</p>
                  <ul className="mt-5 grid gap-3 text-white/66">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 leading-7">
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#58a6ff]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </SectionReveal>
  );
}
