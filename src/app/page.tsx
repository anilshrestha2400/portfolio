import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import {
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  ToolboxSection,
} from "@/components/site/sections";
import { ContactSection, Footer } from "@/components/site/contact";
import { AiChat } from "@/components/site/ai-chat";
import { VisitTracker } from "@/components/site/visit-tracker";
import { StructuredData } from "@/components/site/structured-data";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <ToolboxSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <AiChat />
      <VisitTracker />
      <StructuredData />
    </>
  );
}
