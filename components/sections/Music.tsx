import { ButtonLink } from "@/components/ButtonLink";
import { ImageFrame } from "@/components/ImageFrame";
import { SectionReveal } from "@/components/SectionReveal";
import { galleryImages, imageAssets, music } from "@/data/profile";

export function Music() {
  return (
    <SectionReveal id="music" className="bg-[#0d0d10] py-24 md:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow">Music and creative work</p>
          <h2 className="mt-4 text-balance text-5xl font-semibold leading-[0.95] md:text-7xl">
            {music.title}
          </h2>
          <p className="mt-3 text-xl text-[#58a6ff]">{music.role}</p>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/66">{music.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {music.links.map((link) => (
              <ButtonLink key={link.label} href={link.href} variant="secondary">
                {link.label}
              </ButtonLink>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-3 border-y border-white/12">
            {music.highlights.map((item) => (
              <div key={item.label} className="border-r border-white/10 py-5 pr-4 last:border-r-0">
                <p className="text-xl font-semibold">{item.value}</p>
                <p className="mt-1 text-xs leading-5 text-white/48">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
        <ImageFrame src={imageAssets.music.src} alt={imageAssets.music.alt} className="aspect-[4/5]" />
      </div>
      <div className="section-shell mt-12 grid gap-4 md:grid-cols-4">
        {galleryImages.map((image) => (
          <ImageFrame key={image.src} src={image.src} alt={image.alt} className="aspect-square" sizes="(max-width: 768px) 50vw, 25vw" />
        ))}
      </div>
    </SectionReveal>
  );
}
