import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TextRevealCard } from "@/components/ui/TextRevealCard";
import { BentoGrid } from "@/components/BentoGrid";
import { DesignGallerySection } from "@/components/DesignGallerySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />

        {/* Interactive Philosophy Divider */}
        <section
          aria-label="Editorial Statement"
          className="mx-auto max-w-6xl px-6 md:px-10 py-8 sm:py-12"
        >
          <TextRevealCard
            eyebrow="Philosophy // Multidisciplinary Craft"
            text="Computer Science & Visual Storytelling"
            revealText="Bridging Data, Code & Visual Storytelling"
            hint="Hover or tap to reveal"
          />
        </section>

        <BentoGrid />
        <DesignGallerySection />
        <ProjectsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
