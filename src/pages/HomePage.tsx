import { BookSection } from "../components/BookSection";
import { FaqSection } from "../components/FaqSection";
import { Hero } from "../components/Hero";
import { Journey } from "../components/Journey";
import { Practice } from "../components/Practice";
import { TreatmentsGrid } from "../components/TreatmentsGrid";
import { Visit } from "../components/Visit";

export function HomePage() {
  return (
    <>
      <Hero />
      <TreatmentsGrid />
      <Practice />
      <Journey />
      <Visit />
      <FaqSection />
      <BookSection />
    </>
  );
}
