import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import Packages from "@/components/sections/Packages";
import Portfolio from "@/components/sections/Portfolio";
import DayNightScene from "@/components/sections/DayNightScene";
import Stages from "@/components/sections/Stages";
import Reviews from "@/components/sections/Reviews";
import Contact from "@/components/sections/Contact";
import SceneBreak from "@/components/three/SceneBreak";
import { getSettings } from "@/lib/api";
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

export default async function Home() {
  // Тексты и изображения из админки; пустые значения — fallback на статику
  const settings = await getSettings();
  const contactsOverride =
    settings && settings.contacts.email ? settings.contacts : undefined;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <Hero
          subtitle={settings?.hero_subtitle || undefined}
          poster={settings?.images.hero_poster ?? undefined}
        />
        <Philosophy
          p1={settings?.philosophy_p1 || undefined}
          p2={settings?.philosophy_p2 || undefined}
          about={settings?.about_text || undefined}
          portrait={settings?.images.portrait ?? undefined}
        />
        <Packages
          list={settings?.packages.length ? settings.packages : undefined}
        />
        <Portfolio />
        <DayNightScene />
        <SceneBreak />
        <Stages list={settings?.stages.length ? settings.stages : undefined} />
        <Reviews />
        <Contact
          contactsData={contactsOverride}
          bgImage={settings?.images.contact_bg ?? undefined}
        />
      </main>
    </>
  );
}
