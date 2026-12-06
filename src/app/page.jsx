
import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import WhyUttaraSign from "@/sections/WhyUttaraSign";
import FeaturedProjects from "@/sections/FeaturedProjects";
import WorkingProcess from "@/sections/WorkingProcess";
import ServiceArea from "@/sections/ServiceArea";
import FAQPreview from "@/sections/FAQPreview";
import QuoteSection from "@/sections/QuoteSection";
import Footer from "@/components/Footer";



export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyUttaraSign />
      <FeaturedProjects />
      <WorkingProcess />
      <ServiceArea />
      <FAQPreview />
      <QuoteSection />
      <Footer />
      
    </>
  );
}
