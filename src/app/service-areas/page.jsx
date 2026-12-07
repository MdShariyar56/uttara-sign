
import ServiceAreasHero from "@/components/ServiceAreas/ServiceAreasHero";
import ServiceAreasCoverage from "@/components/ServiceAreas/ServiceAreasCoverage";
import ServiceAreasBenefits from "@/components/ServiceAreas/ServiceAreasBenefits";
import ServiceAreasCTA from "@/components/ServiceAreas/ServiceAreasCTA";

export default function ServiceAreasPage() {
  return (
    <main>
      <ServiceAreasHero />
      <ServiceAreasCoverage />
      <ServiceAreasBenefits />
      <ServiceAreasCTA />
    </main>
  );
}
