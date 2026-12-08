import ShopfrontSignageHero from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageHero";
import ShopfrontSignageOverview from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageOverview";
import ShopfrontSignageTypes from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageTypes";
import ShopfrontSignageMaterials from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageMaterials";
import ShopfrontSignageApplications from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageApplications";
import ShopfrontSignageProcess from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageProcess";
import ShopfrontSignageGallery from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageGallery";
import ShopfrontSignageFAQ from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageFAQ";
import ShopfrontSignageCTA from "@/components/ServiceDetails/ShopfrontSignage/ShopfrontSignageCTA";

export default function ShopfrontSignagePage() {
  return (
    <main>
      <ShopfrontSignageHero />
      <ShopfrontSignageOverview />
      <ShopfrontSignageTypes />
      <ShopfrontSignageMaterials />
      <ShopfrontSignageApplications />
      <ShopfrontSignageProcess />
      <ShopfrontSignageGallery />
      <ShopfrontSignageFAQ />
      <ShopfrontSignageCTA />
    </main>
  );
}