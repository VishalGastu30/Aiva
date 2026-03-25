import { TopNavBar } from "@/components/layout/top-nav-bar";
import { BottomNavBar } from "@/components/layout/bottom-nav-bar";
import { HeroSection } from "@/components/landing/hero-section";
import { BentoGrid } from "@/components/landing/bento-grid";

export default function Home() {
  return (
    <>
      <TopNavBar />
      
      <main className="relative min-h-screen pt-24 pb-32 overflow-hidden px-6 lg:px-12">
        {/* Background Abstract Visualization */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20">
          <div className="absolute inset-0 border-2 border-[#ff6a2a]/10 rounded-full animate-[spin_60s_linear_infinite]" />
          <div className="absolute inset-20 border-t-2 border-r-2 border-[#ff6a2a] rounded-full animate-[spin_45s_linear_infinite_reverse]" />
          <div className="absolute inset-40 border-2 border-[#ff6a2a]/10 rounded-full animate-[spin_30s_linear_infinite]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,42,0.2)_0%,transparent_60%)] blur-3xl" />
        </div>

        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">
          <HeroSection />
          <BentoGrid />
        </div>
      </main>

      <BottomNavBar />
    </>
  );
}
