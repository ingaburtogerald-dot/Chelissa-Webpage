import type { Route } from "./+types/home";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { BentoGrid } from "../components/BentoGrid";
import { Gallery } from "../components/Gallery";
import { Process } from "../components/Process";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Chelissa's Artstyle | Sublimación Premium" },
    { name: "description", content: "Llevamos tu imaginación a la realidad. Arte y sublimación premium." },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 overflow-hidden selection:bg-brand-magenta selection:text-white">
      <Navbar />
      <WhatsAppButton />
      <Hero />
      <BentoGrid />
      <Gallery />
      <Process />
      <Footer />
    </div>
  );
}
