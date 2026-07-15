import { ImageFrame } from "@/components/ImageFrame";
import { SectionReveal } from "@/components/SectionReveal";
import { aboutKeywords, education, imageAssets, profile } from "@/data/profile";

export function About() {
  return (
    <SectionReveal id="about" className="section-shell py-24 md:py-32">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <p className="eyebrow">About</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight md:text-6xl">
            Analytical by training, creative by instinct.
          </h2>
        </div>
        <p className="text-lg leading-8 text-white/66">
          {profile.school} anchors the business side of my work, while music gives it texture. I am interested in
          consulting because it rewards structure, clear communication, and the ability to understand what people and
          markets are really doing.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <ImageFrame src={imageAssets.about.src} alt={imageAssets.about.alt} className="aspect-[5/4]" />
        <div className="grid content-between gap-8 border-y border-white/12 py-7">
          <div>
            <h3 className="text-2xl font-semibold">Education</h3>
            {education.map((item) => (
              <div key={item.school} className="mt-5">
                <p className="text-lg font-medium text-white">{item.school}</p>
                <p className="mt-1 text-white/62">{item.degree}</p>
                <p className="mt-1 text-sm text-white/45">{item.dates}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.details.map((detail) => (
                    <span key={detail} className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/62">
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {aboutKeywords.map((keyword) => (
              <span key={keyword} className="rounded-full bg-white text-black px-4 py-2 text-sm font-semibold">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
