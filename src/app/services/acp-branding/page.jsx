import ACPBrandingHero from "@/components/ServiceDetails/ACPBranding/ACPBrandingHero";
import ACPBrandingOverview from "@/components/ServiceDetails/ACPBranding/ACPBrandingOverview";
import ACPBrandingTypes from "@/components/ServiceDetails/ACPBranding/ACPBrandingTypes";
import ACPBrandingMaterials from "@/components/ServiceDetails/ACPBranding/ACPBrandingMaterials";
import ACPBrandingApplications from "@/components/ServiceDetails/ACPBranding/ACPBrandingApplications";
import ACPBrandingProcess from "@/components/ServiceDetails/ACPBranding/ACPBrandingProcess";
import ACPBrandingGallery from "@/components/ServiceDetails/ACPBranding/ACPBrandingGallery";
import ACPBrandingFAQ from "@/components/ServiceDetails/ACPBranding/ACPBrandingFAQ";
import ACPBrandingCTA from "@/components/ServiceDetails/ACPBranding/ACPBrandingCTA";

export default function ACPBrandingPage() {
  return (
    <main>
      <ACPBrandingHero />
      <ACPBrandingOverview />
      <ACPBrandingTypes />
      <ACPBrandingMaterials />
      <ACPBrandingApplications />
      <ACPBrandingProcess />
      <ACPBrandingGallery />
      <ACPBrandingFAQ />
      <ACPBrandingCTA />
    </main>
  );
}