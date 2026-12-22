"use client";

import SiteHeader from "@/components/chrome/SiteHeader";
import AboutSection from "@/components/home/AboutSection";
import ContactSection from "@/components/home/ContactSection";
import CompaniesSection from "@/components/home/CompaniesSection";
import StacksSection from "@/components/home/StacksSection";
import Opening from "@/components/opening/Opening";
import Stage from "@/components/stage/Stage";

export default function HomeView() {
  return (
    <>
      <Opening />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Stage />
        {/* FitSection ("Monte a sua vaga") is hidden for now; the component is kept. */}
        <AboutSection />
        <CompaniesSection />
        <StacksSection />
      </main>
      <ContactSection />
    </>
  );
}
