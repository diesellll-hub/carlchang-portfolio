import { Download } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionReveal } from "@/components/SectionReveal";
import { profile } from "@/data/profile";

export function Resume() {
  return (
    <SectionReveal id="resume" className="section-shell py-24 md:py-32">
      <div className="grid gap-8 border-y border-white/12 py-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="eyebrow">Resume</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight md:text-6xl">
            A concise snapshot for recruiting and networking.
          </h2>
        </div>
        <div className="bg-white p-6 text-black">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-black text-white">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold">{profile.name}</h3>
              <p className="mt-2 leading-7 text-black/68">
                Resume file placeholder. Replace it with the real resume from the materials folder when available.
              </p>
              <ButtonLink href={profile.resumePath} download className="mt-6 bg-black text-white hover:bg-[#58a6ff]">
                Download Resume
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
