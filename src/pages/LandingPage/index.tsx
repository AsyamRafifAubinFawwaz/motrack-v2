import { FloatingWA } from "../../components/layout/FloatingWA";
import { Footer } from "../../components/layout/Footer";
import { Navbar } from "../../components/layout/Navbar";
import { ClosingCTA } from "./sections/ClosingCTA";
import { Hero } from "./sections/Hero";
import { Portfolio } from "./sections/Portfolio";
import { Pricing } from "./sections/Pricing";
import { Services } from "./sections/Services";
import { StatsBar } from "./sections/StatsBar";
import { Workflow } from "./sections/Workflow";

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        <Workflow />
        <Services />
        <Portfolio />
        <Pricing />
        <ClosingCTA />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}
