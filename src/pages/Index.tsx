import { lazy, Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SkillsBento } from "@/components/sections/SkillsBento";
import { ProjectsBento } from "@/components/sections/ProjectsBento";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";
import { FluidDivider } from "@/components/FluidDivider";
import { CursorFollower } from "@/components/CursorFollower";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      {/* Custom cursor - hidden on mobile */}
      <div className="hidden md:block">
        <CursorFollower />
      </div>
      
      <Navbar />
      <Hero />
      
      <FluidDivider variant="wave" />
      <About />
      
      <FluidDivider variant="blob" flip />
      <SkillsBento />
      
      <FluidDivider variant="organic" />
      <ProjectsBento />
      
      <FluidDivider variant="wave" flip />
      <Experience />
      
      <FluidDivider variant="blob" />
      <Contact />
      
      <Footer />
    </main>
  );
};

export default Index;
