import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/ui/Hero";
import { Work } from "@/components/ui/Work";
import { Process } from "@/components/ui/Process";
import { Team } from "@/components/ui/Team";
import { Metrics } from "@/components/ui/Metrics";
import { Contact } from "@/components/ui/Contact";
import { Footer } from "@/components/ui/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <Hero />
      <Work />
      <Metrics />
      <Process />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
