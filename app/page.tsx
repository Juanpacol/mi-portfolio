import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Achievements } from "@/components/sections/Achievements";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Dock } from "@/components/ui/Dock";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col bg-white">
      <Hero />
      <Projects />
      <CaseStudy />
      <TechStack />
      <Achievements />
      <About />
      <Services />
      <Process />
      <Footer />
      <Dock />
      <LanguageToggle />
    </div>
  );
}
