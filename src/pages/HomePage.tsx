import { About } from "../components/About";
import { BookSection } from "../components/BookSection";
import { FaqSection } from "../components/FaqSection";
import { Hero } from "../components/Hero";
import { Practice } from "../components/Practice";
import { Prevention } from "../components/Prevention";
import { TreatmentsGrid } from "../components/TreatmentsGrid";
import { Visit } from "../components/Visit";

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <TreatmentsGrid />
      <Practice />
      <Prevention />
      <Visit />
      <FaqSection />
      <BookSection />
    </>
  );
}
