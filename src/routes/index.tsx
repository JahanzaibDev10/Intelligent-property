import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { useSmoothScroll } from "@/components/site/useSmoothScroll";
import { Hero } from "@/components/site/sections/Hero";
import { Problem } from "@/components/site/sections/Problem";
import { Platform } from "@/components/site/sections/Platform";
import { Paths } from "@/components/site/sections/Paths";
import { Programme } from "@/components/site/sections/Programme";
import { Momentum } from "@/components/site/sections/Momentum";
import { FinalCTA } from "@/components/site/sections/FinalCTA";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useSmoothScroll();
  return (
    <div className="bg-background">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Platform />
        <Paths />
        <Programme />
        <Momentum />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
