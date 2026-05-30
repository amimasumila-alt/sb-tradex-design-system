import { Navigation } from "@/components/sections/navigation";
import { Hero } from "@/components/sections/hero";
import { StatsBar } from "@/components/sections/stats-bar";
import { Features } from "@/components/sections/features";
import { SignalPreview } from "@/components/sections/signal-preview";
import { Performance } from "@/components/sections/performance";
import { Membership } from "@/components/sections/membership";
import { Footer } from "@/components/sections/footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <Navigation />
      <Hero />
      <StatsBar />
      <Features />
      <SignalPreview />
      <Performance />
      <Membership />
      <Footer />
    </div>
  );
}
