import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { TechTicker } from "@/components/TechTicker";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground pb-20 selection:bg-blue-500/30 selection:text-blue-100">
      <Hero />
      <TechTicker />
      <Services />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}
