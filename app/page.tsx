import Header from "@/app/components/Header";
import HeroSection from "@/app/components/HeroSection";
import WhatIDoSection from "@/app/components/WhatIDoSection";
import ToolsSection from "@/app/components/ToolsSection";
import ProjectsSection from "@/app/components/ProjectsSection";
import AboutSection from "@/app/components/AboutSection";
import ClientsSection from "@/app/components/ClientsSection";
import TestimonialsSection from "@/app/components/TestimonialsSection";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WhatIDoSection />
        <ToolsSection />
        <ProjectsSection />
        <AboutSection />
        {/* <ClientsSection /> */}
        {/* <TestimonialsSection /> */}
      </main>
      <Footer />
    </>
  );
}
