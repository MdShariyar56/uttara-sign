
import ContactHero from "@/components/Contact/ContactHero";
import ContactInformation from "@/components/Contact/ContactInformation";
import ContactForm from "@/components/Contact/ContactForm";
import ContactLocation from "@/components/Contact/ContactLocation";
import ContactCTA from "@/components/Contact/ContactCTA";

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactInformation />
      <ContactForm />
      <ContactLocation />
      <ContactCTA />
    </main>
  );
}
