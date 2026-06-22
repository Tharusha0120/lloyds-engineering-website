import AboutHero from "@/components/sections/about/AboutHero";
import StorySection from "@/components/sections/about/StorySection";
import MissionVisionValues from "@/components/sections/about/MissionVisionValues";
import EnsolexCollaboration from "@/components/sections/about/EnsolexCollaboration";

export const metadata = {
  title: "About Us — Lloyds Engineering & Innovations",
  description:
    "Learn about Lloyds Engineering & Innovations — our story, mission, values, and our partnership with Ensolex Germany.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StorySection />
      <MissionVisionValues />
      <EnsolexCollaboration />
    </>
  );
}