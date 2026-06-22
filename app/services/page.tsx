import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import HowWeWork from "@/components/sections/services/HowWeWork";
import WhyChooseUs from "@/components/sections/services/WhyChooseUs";

export const metadata = {
  title: "Services — Lloyds Engineering & Innovations",
  description:
    "Explore our engineering services: Electrical, Electronic, Automation & Control, Embedded Systems, IoT & Smart Systems, and Design & Prototyping.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <HowWeWork />
      <WhyChooseUs />
    </>
  );
}