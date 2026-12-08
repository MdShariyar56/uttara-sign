
import OfficeReceptionSignsHero from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsHero";
import OfficeReceptionSignsOverview from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsOverview";
import OfficeReceptionSignsTypes from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsTypes";
import OfficeReceptionSignsMaterials from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsMaterials";
import OfficeReceptionSignsApplications from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsApplications";
import OfficeReceptionSignsProcess from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsProcess";
import OfficeReceptionSignsGallery from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsGallery";
import OfficeReceptionSignsFAQ from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsFAQ";
import OfficeReceptionSignsCTA from "@/components/ServiceDetails/OfficeReceptionSigns/OfficeReceptionSignsCTA";

export default function OfficeReceptionSignsPage() {
  return (
    <main>
      <OfficeReceptionSignsHero />
      <OfficeReceptionSignsOverview />
      <OfficeReceptionSignsTypes />
      <OfficeReceptionSignsMaterials />
      <OfficeReceptionSignsApplications />
      <OfficeReceptionSignsProcess />
      <OfficeReceptionSignsGallery />
      <OfficeReceptionSignsFAQ />
      <OfficeReceptionSignsCTA />
    </main>
  );
}
