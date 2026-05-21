import { Footer } from "./_components/Footer";
import { Hero } from "./_components/Hero";
import { SectionAntes } from "./_components/SectionAntes";
import { SectionCierre } from "./_components/SectionCierre";
import { SectionComoFunciona } from "./_components/SectionComoFunciona";
import { SectionDespues } from "./_components/SectionDespues";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SectionAntes />
      <SectionDespues />
      <SectionComoFunciona />
      <SectionCierre />
      <Footer />
    </>
  );
}
