import { Navigation } from "../components/Navigation";
import { Hero } from "../components/Hero";
import { Expertise } from "../components/Expertise";
import { CaseStudies } from "../components/CaseStudies";
import { About } from "../components/About";
import { TechStack } from "../components/TechStack";
import { CTABlock } from "../components/CTABlock";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export function Home() {
  return (
    <>
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        <Hero />
        <Expertise />
        <CaseStudies />
        <About />
        <TechStack />
        <CTABlock />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}