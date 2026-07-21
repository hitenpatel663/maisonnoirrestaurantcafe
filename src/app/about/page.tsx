import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/shared/page-hero";
import { ChefSection } from "@/components/sections/chef-section";
import { Reveal } from "@/components/shared/reveal";
import { ReservationCta } from "@/components/sections/reservation-cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the story of Maison Noir — a sanctuary of contemporary European fine dining in Mayfair, London.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Our Story"
        subtitle="Where darkness becomes canvas, and every course becomes a memory."
        image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Maison Noir dining room"
      />

      <section className="py-24 md:py-32 section-pad bg-background">
        <div className="container-luxury grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-gold mb-4">
              Since 2019
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-[1.1]">
              Born from Restraint
            </h2>
            <div className="mt-8 space-y-5 text-muted leading-relaxed">
              <p>
                Maison Noir began as a quiet ambition: to create a dining room
                in Mayfair where luxury is felt, not announced. Founded by Chef
                Élise Moreau and hospitality director Julien Moreau, the
                restaurant was conceived as a sanctuary — intimate, cinematic,
                and deliberately unhurried.
              </p>
              <p>
                Our name reflects our philosophy. Noir is not emptiness; it is
                the space in which flavour, light, and conversation can take
                form. We strip away excess so that what remains — seasonality,
                technique, hospitality — can speak with clarity.
              </p>
              <p>
                Today, Maison Noir stands as a fictional beacon of contemporary
                European fine dining: a place where guests arrive for dinner
                and leave with a memory they return to for years.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} direction="right">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury table setting at Maison Noir"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 section-pad bg-surface">
        <div className="container-luxury max-w-3xl text-center mx-auto">
          <Reveal>
            <p className="font-serif text-3xl md:text-4xl text-foreground leading-snug">
              “We do not chase trends. We chase the moment when a guest falls
              silent after the first bite — that is our measure of success.”
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.25em] text-gold">
              Élise Moreau
            </p>
          </Reveal>
        </div>
      </section>

      <ChefSection />
      <ReservationCta />
    </>
  );
}
