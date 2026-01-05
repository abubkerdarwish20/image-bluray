import HeroSection from "@/components/HeroSection";
import GallerySection from "@/components/GallerySection";

export default async function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <GallerySection />
    </main>
  );
}
