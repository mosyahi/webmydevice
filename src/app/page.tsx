import { Navbar } from "@/components/Navbar";
import { HeroDownload } from "@/components/HeroDownload";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { FeaturesBento } from "@/components/FeaturesBento";
import { BenchmarkSection } from "@/components/BenchmarkSection";
import { FaqAndFooter } from "@/components/FaqAndFooter";

export default function MyDeviceLandingPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      {/* Pure CSS Fluent Acrylic Ambient Light Orbs (ZERO 3D / WebGL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{ opacity: "var(--orb-opacity)" }}
      >
        <div className="animate-orb-a absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full bg-orange-500/45 blur-[130px]" />
        <div className="animate-orb-b absolute top-1/4 -right-24 h-[500px] w-[500px] rounded-full bg-sky-500/40 blur-[140px]" />
        <div className="animate-orb-a absolute bottom-10 left-1/3 h-[420px] w-[420px] rounded-full bg-amber-500/25 blur-[135px]" />
      </div>

      <Navbar />
      <HeroDownload />
      <ScreenshotGallery />
      <FeaturesBento />
      <BenchmarkSection />
      <FaqAndFooter />
    </main>
  );
}
