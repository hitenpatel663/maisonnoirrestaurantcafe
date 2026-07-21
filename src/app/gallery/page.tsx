import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { ReservationCta } from "@/components/sections/reservation-cta";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual journey through Maison Noir — dining room ambiance, plating artistry, and the atmosphere of Mayfair fine dining.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="Light, shadow, and the quiet theatre of the dining room."
        image="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Restaurant ambiance"
      />
      <section className="py-20 md:py-28 section-pad bg-background">
        <div className="container-luxury">
          <GalleryGrid />
        </div>
      </section>
      <ReservationCta />
    </>
  );
}
