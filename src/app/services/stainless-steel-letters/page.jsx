
import StainlessSteelLettersHero from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersHero";
import StainlessSteelLettersOverview from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersOverview";
import StainlessSteelLettersTypes from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersTypes";
import StainlessSteelLettersMaterials from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersMaterials";
import StainlessSteelLettersApplications from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersApplications";
import StainlessSteelLettersProcess from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersProcess";
import StainlessSteelLettersGallery from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersGallery";
import StainlessSteelLettersFAQ from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersFAQ";
import StainlessSteelLettersCTA from "@/components/ServiceDetails/StainlessSteelLetters/StainlessSteelLettersCTA";

export default function StainlessSteelLettersPage() {
  return (
    <main>
      <StainlessSteelLettersHero />
      <StainlessSteelLettersOverview />
      <StainlessSteelLettersTypes />
      <StainlessSteelLettersMaterials />
      <StainlessSteelLettersApplications />
      <StainlessSteelLettersProcess />
      <StainlessSteelLettersGallery />
      <StainlessSteelLettersFAQ />
      <StainlessSteelLettersCTA />
    </main>
  );
}
