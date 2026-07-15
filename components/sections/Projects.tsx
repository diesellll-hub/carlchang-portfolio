import { ButtonLink } from "@/components/ButtonLink";
import { SectionReveal } from "@/components/SectionReveal";
import { projects } from "@/data/profile";

export function Projects() {
  return (
    <SectionReveal id="projects" className="section-shell py-24 md:py-32">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="eyebrow">Projects</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight md:text-6xl">
            Finance and consulting work, ready for verified detail.
          </h2>
        </div>
        <p className="max-w-sm text-white/56">
          Project buttons are intentionally placeholders until source files or public links are available.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {projects.map((project) => {
          const Icon = project.icon;
          return (
            <article
              key={project.title}
              className="group border border-white/12 bg-white/[0.035] p-6 transition hover:border-[#58a6ff]/50 hover:bg-white/[0.055]"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-sm text-[#58a6ff]">{project.type}</p>
                  <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
                </div>
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-black transition group-hover:bg-[#58a6ff]">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-5 leading-7 text-white/64">{project.description}</p>
              <p className="mt-5 text-sm text-white/50">
                <span className="text-white/78">Role:</span> {project.role}
              </p>
              <p className="mt-2 text-sm text-white/50">
                <span className="text-white/78">Result:</span> {project.outcome}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/62">
                    {skill}
                  </span>
                ))}
              </div>
              <ButtonLink href={project.href} variant="ghost" className="mt-7 px-0">
                View Project
              </ButtonLink>
            </article>
          );
        })}
      </div>
    </SectionReveal>
  );
}
