
import AcrylicSignageHero from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageHero";
import AcrylicSignageOverview from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageOverview";
import AcrylicSignageTypes from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageTypes";
import AcrylicSignageMaterials from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageMaterials";
import AcrylicSignageApplications from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageApplications";
import AcrylicSignageProcess from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageProcess";
import AcrylicSignageGallery from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageGallery";
import AcrylicSignageFAQ from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageFAQ";
import AcrylicSignageCTA from "@/components/ServiceDetails/AcrylicSignage/AcrylicSignageCTA";

export default function AcrylicSignagePage() {
  return (
    <main>
      <AcrylicSignageHero />
      <AcrylicSignageOverview />
      <AcrylicSignageTypes />
      <AcrylicSignageMaterials />
      <AcrylicSignageApplications />
      <AcrylicSignageProcess />
      <AcrylicSignageGallery />
      <AcrylicSignageFAQ />
      <AcrylicSignageCTA />
    </main>
  );
}
