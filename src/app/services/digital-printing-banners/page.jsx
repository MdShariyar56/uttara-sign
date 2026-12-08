import DigitalPrintingBannersHero from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersHero";
import DigitalPrintingBannersOverview from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersOverview";
import DigitalPrintingBannersTypes from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersTypes";
import DigitalPrintingBannersMaterials from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersMaterials";
import DigitalPrintingBannersApplications from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersApplications";
import DigitalPrintingBannersProcess from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersProcess";
import DigitalPrintingBannersGallery from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersGallery";
import DigitalPrintingBannersFAQ from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersFAQ";
import DigitalPrintingBannersCTA from "@/components/ServiceDetails/DigitalPrintingBanners/DigitalPrintingBannersCTA";

export default function DigitalPrintingBannersPage() {
  return (
    <main>
      <DigitalPrintingBannersHero />
      <DigitalPrintingBannersOverview />
      <DigitalPrintingBannersTypes />
      <DigitalPrintingBannersMaterials />
      <DigitalPrintingBannersApplications />
      <DigitalPrintingBannersProcess />
      <DigitalPrintingBannersGallery />
      <DigitalPrintingBannersFAQ />
      <DigitalPrintingBannersCTA />
    </main>
  );
}