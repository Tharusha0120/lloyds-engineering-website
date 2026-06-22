import ContactHero from "@/components/sections/contact/ContactHero";
import ContactInfoForm from "@/components/sections/contact/ContactInfoForm";
import ContactMap from "@/components/sections/contact/ContactMap";

export const metadata = {
  title: "Contact — Lloyds Engineering & Innovations",
  description:
    "Get in touch with Lloyds Engineering & Innovations. We are here to help you build innovative engineering solutions.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfoForm />
      <ContactMap />
    </>
  );
}