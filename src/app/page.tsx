import { HeroSection } from "@/components/sections/HeroSection";
import { LandingSections } from "@/components/sections/LandingSections";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <LandingSections />
      </main>
    </div>
  );
}
