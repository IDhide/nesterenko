import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import Packages from "@/components/sections/Packages";
import Portfolio from "@/components/sections/Portfolio";
import DayNightScene from "@/components/sections/DayNightScene";
import Stages from "@/components/sections/Stages";
import Contact from "@/components/sections/Contact";
import SceneBreak from "@/components/three/SceneBreak";
import { site } from "@/lib/seo";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: `${site.name} — дизайн интерьеров`,
      url: site.url,
      description: site.description,
      image: `${site.url}${site.ogImage.url}`,
      email: site.email,
      sameAs: site.sameAs,
      priceRange: "₽₽",
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "ru-RU",
      publisher: { "@id": `${site.url}/#business` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Philosophy />
        <Packages />
        <Portfolio />
        <DayNightScene />
        <SceneBreak />
        <Stages />
        <Contact />
      </main>
    </>
  );
}
