
import PylonOutdoorSignsHero from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsHero";
import PylonOutdoorSignsOverview from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsOverview";
import PylonOutdoorSignsTypes from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsTypes";
import PylonOutdoorSignsMaterials from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsMaterials";
import PylonOutdoorSignsApplications from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsApplications";
import PylonOutdoorSignsProcess from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsProcess";
import PylonOutdoorSignsGallery from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsGallery";
import PylonOutdoorSignsFAQ from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsFAQ";
import PylonOutdoorSignsCTA from "@/components/ServiceDetails/PylonOutdoorSigns/PylonOutdoorSignsCTA";

export default function PylonOutdoorSignsPage() {
  return (
    <main>
      <PylonOutdoorSignsHero />
      <PylonOutdoorSignsOverview />
      <PylonOutdoorSignsTypes />
      <PylonOutdoorSignsMaterials />
      <PylonOutdoorSignsApplications />
      <PylonOutdoorSignsProcess />
      <PylonOutdoorSignsGallery />
      <PylonOutdoorSignsFAQ />
      <PylonOutdoorSignsCTA />
    </main>
  );
}
