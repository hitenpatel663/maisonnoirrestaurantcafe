import { Hero } from "@/components/sections/hero";
import { SignatureDishes } from "@/components/sections/signature-dishes";
import { AboutPreview } from "@/components/sections/about-preview";
import { ChefSection } from "@/components/sections/chef-section";
import { DiningExperience } from "@/components/sections/dining-experience";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { PrivateEvents } from "@/components/sections/private-events";
import { Testimonials } from "@/components/sections/testimonials";
import { ReservationCta } from "@/components/sections/reservation-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignatureDishes />
      <AboutPreview />
      <ChefSection />
      <DiningExperience />
      <GalleryPreview />
      <PrivateEvents />
      <Testimonials />
      <ReservationCta />
    </>
  );
}
