import About from "./components/about/page";
import Contact from "./components/contact/index";
import Experience from "./components/experience/page";
import HeroSection from "./components/hero-section/page";
import Projects from "./components/projects/index";
import Skills from "./components/skills/page";
import SectionReveal from "./components/SectionReveal";
import Education from "./components/education/page";
import Capabilities from "./components/capabilities/page";

import "./css/card.css";
export default function Home() {
  return (
    <>
      <HeroSection />

      <SectionReveal>
        <About />
      </SectionReveal>

      <SectionReveal>
        <Projects />
      </SectionReveal>

      <SectionReveal>
        <Capabilities />
      </SectionReveal>

      <SectionReveal>
        <Skills />
      </SectionReveal>

      <SectionReveal>
        <Education />
      </SectionReveal>

      <SectionReveal>
        <Experience />
      </SectionReveal>

      <SectionReveal>
        <Contact />
      </SectionReveal>
    </>
  );
}
