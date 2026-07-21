import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { MenuExplorer } from "@/components/sections/menu-explorer";
import { ReservationCta } from "@/components/sections/reservation-cta";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the seasonal menu at Maison Noir — starters, seafood, premium steaks, desserts, cocktails, and an exceptional wine collection.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        title="The Menu"
        subtitle="Seasonal compositions of contemporary European cuisine, refined with quiet precision."
        image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Plated fine dining course"
      />
      <section className="py-20 md:py-28 section-pad bg-background">
        <div className="container-luxury">
          <MenuExplorer />
        </div>
      </section>
      <ReservationCta />
    </>
  );
}
