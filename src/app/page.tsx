import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import Packages from "@/components/sections/Packages";
import Portfolio from "@/components/sections/Portfolio";
import DayNightScene from "@/components/sections/DayNightScene";
import Stages from "@/components/sections/Stages";
import Contact from "@/components/sections/Contact";
import SceneBreak from "@/components/three/SceneBreak";

export default function Home() {
  return (
    <>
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
