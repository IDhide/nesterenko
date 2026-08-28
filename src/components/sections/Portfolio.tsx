import ProjectsDeck from "@/components/sections/ProjectsDeck";
import Reveal from "@/components/ui/Reveal";
import { getProjects } from "@/lib/api";

export default async function Portfolio() {
  const projects = await getProjects();
  return (
    <section id="portfolio" className="scroll-mt-24 bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="micro text-accent-deep">Портфолио</p>
          <h2 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12]">
            Избранные проекты
          </h2>
        </Reveal>

        <Reveal className="mt-14 md:mt-20">
          <ProjectsDeck projects={projects} />
        </Reveal>
      </div>
    </section>
  );
}
