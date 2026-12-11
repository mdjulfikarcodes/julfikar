
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main id="top">
      <Hero />

      <About />

      <Skills />

      <Education />

      <Experience />

      <ProjectsSection />

      <ContactSection />
    </main>
  );
}
