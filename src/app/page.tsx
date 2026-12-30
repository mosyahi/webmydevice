import { Navbar } from "@/components/Navbar";
import { HeroDownload } from "@/components/HeroDownload";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { FeaturesBento } from "@/components/FeaturesBento";
import { ReleaseStatsSection } from "@/components/ReleaseStatsSection";
import { BenchmarkSection } from "@/components/BenchmarkSection";
import { ThreadsTestimonials } from "@/components/ThreadsTestimonials";
import { SaweriaSupporters } from "@/components/SaweriaSupporters";
import { FaqSection, SiteFooter } from "@/components/FaqAndFooter";

export default function MyDeviceLandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only fixed top-3 left-3 z-[100] rounded-lg border-2 border-[#18181b] bg-[#faae2b] px-4 py-2 text-sm font-extrabold text-[#18181b] shadow-[3px_3px_0_#18181b] focus:not-sr-only"
      >
        Langsung ke konten utama
      </a>
      <Navbar />
      <main id="main-content">
        <HeroDownload />
        <ScreenshotGallery />
        <FeaturesBento />
        <ReleaseStatsSection />
        <BenchmarkSection />
        <ThreadsTestimonials />
        <SaweriaSupporters />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
