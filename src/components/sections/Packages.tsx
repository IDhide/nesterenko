import { packages as staticPackages } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";
import PackageCard from "@/components/ui/PackageCard";

const visuals = {
  Эскизный: "sketch",
  Стандартный: "plan",
  Технический: "blueprint",
  Полный: "room",
} as const;

type Pkg = { title: string; essence: string; items: readonly string[] };

export default function Packages({ list }: { list?: Pkg[] }) {
  // Состав пакетов из админки (SiteSettings); по умолчанию — статика
  const pkgs: readonly Pkg[] = list && list.length > 0 ? list : staticPackages;
  const featuredTitle =
    staticPackages.find((pkg) => pkg.featured)?.title ?? "Стандартный";

  return (
    <section id="packages" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="micro text-accent-deep">Услуги</p>
          <h2 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12]">
            Пакеты услуг
          </h2>
          <p className="mt-4 max-w-[52ch] text-pretty leading-relaxed text-foreground-soft">
            Четыре формата под разные задачи: от планировки до проекта
            с полным сопровождением стройки.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-start gap-4 md:mt-20 md:grid-cols-2 md:gap-5 lg:mt-24 lg:grid-cols-4 lg:items-stretch">
          {pkgs.map((pkg, i) => (
            <Reveal key={pkg.title} delay={i * 70} className="h-full">
              <PackageCard
                pkg={pkg}
                index={i}
                featured={pkg.title === featuredTitle}
                visual={visuals[pkg.title as keyof typeof visuals] ?? "plan"}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
