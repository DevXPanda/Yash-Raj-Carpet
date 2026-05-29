import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedCollections } from "@/components/sections/FeaturedCollections";
import { CraftsmanshipStory } from "@/components/sections/CraftsmanshipStory";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { CustomRugCTA } from "@/components/sections/CustomRugCTA";
import { InstagramGallery } from "@/components/sections/InstagramGallery";
import { LogisticsBar } from "@/components/sections/LogisticsBar";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <CraftsmanshipStory />
      <TestimonialSection />
      <CustomRugCTA />
      <InstagramGallery />
      <LogisticsBar />
    </>
  );
}
