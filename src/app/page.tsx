import { AboutSection } from "@/components/AboutSection";
import { ContactCta } from "@/components/ContactCta";
import { FeaturedWork } from "@/components/FeaturedWork";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Hero } from "@/components/Hero";
import { SkillsSection } from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <AboutSection />
      <SkillsSection />
      <GitHubActivity />
      <ContactCta />
    </>
  );
}
