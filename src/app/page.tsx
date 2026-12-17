import { Navbar } from "@/components/Navbar";
import { HeroDownload } from "@/components/HeroDownload";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { FeaturesBento } from "@/components/FeaturesBento";
import { BenchmarkSection } from "@/components/BenchmarkSection";
import { FaqAndFooter } from "@/components/FaqAndFooter";

export default function MyDeviceLandingPage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <HeroDownload />
      <ScreenshotGallery />
      <FeaturesBento />
      <BenchmarkSection />
      <FaqAndFooter />
    </main>
  );
}
