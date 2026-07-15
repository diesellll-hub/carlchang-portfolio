import { ButtonLink } from "@/components/ButtonLink";
import { ImageFrame } from "@/components/ImageFrame";
import { SectionReveal } from "@/components/SectionReveal";
import { imageAssets, profile } from "@/data/profile";

export function Hero() {
  return (
    <SectionReveal id="home" className="section-shell min-h-screen pt-28 md:pt-32">
      <div className="grid min-h-[calc(100vh-8rem)] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative z-10">
          <p className="eyebrow">Finance meets music</p>
          <h1 className="mt-5 max-w-4xl text-balance text-6xl font-semibold leading-[0.9] tracking-normal text-white md:text-8xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-2xl leading-tight text-white/86 md:text-3xl">
            {profile.headline}
          </p>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/62 md:text-lg">{profile.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#projects">View My Work</ButtonLink>
            <ButtonLink href={profile.resumePath} download variant="secondary">
              Download Resume
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
          <div className="absolute -left-6 top-8 hidden h-24 w-24 border-l border-t border-[#58a6ff]/70 md:block" />
          <ImageFrame
            src={imageAssets.hero.src}
            alt={imageAssets.hero.alt}
            priority
            className="aspect-[4/5] shadow-[0_30px_100px_rgba(0,0,0,0.38)]"
            imageClassName="object-center"
          />
        </div>
      </div>
    </SectionReveal>
  );
}
