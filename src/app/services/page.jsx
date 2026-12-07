import ServicesHero from "@/components/Services/ServicesHero";
import ServiceCategories from "@/components/Services/ServiceCategories";
import FeaturedServices from "@/components/Services/FeaturedServices";
import OurCapabilities from "@/components/Services/OurCapabilities";
import ServiceProcess from "@/components/Services/ServiceProcess";
import ServicesCTA from "@/components/Services/ServicesCTA";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServiceCategories />
      <FeaturedServices />
      <OurCapabilities />
      <ServiceProcess />
      <ServicesCTA />
      <Footer/>
    </main>
  );
}