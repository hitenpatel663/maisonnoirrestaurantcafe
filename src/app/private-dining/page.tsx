import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { PRIVATE_EVENTS } from "@/data/content";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Private Dining",
  description:
    "Host corporate dinners, celebrations, wedding receptions, and VIP experiences in Maison Noir's exclusive private rooms.",
};

export default function PrivateDiningPage() {
  return (
    <>
      <PageHero
        title="Private Dining"
        subtitle="Exclusive rooms for evenings that demand discretion, beauty, and flawless service."
        image="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Private dining event"
      />

      <section className="py-24 md:py-32 section-pad bg-background">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Experiences"
            title="Crafted for Your Occasion"
            description="From intimate celebrations to board dinners, every private event is designed around your vision."
          />

          <div className="space-y-16 md:space-y-24">
            {PRIVATE_EVENTS.map((event, i) => (
              <Reveal key={event.id}>
                <article
                  className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                    i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
                      0{i + 1}
                    </p>
                    <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                      {event.title}
                    </h2>
                    <p className="mt-5 text-muted leading-relaxed text-lg">
                      {event.description}
                    </p>
                    <p className="mt-4 text-sm text-muted/80">
                      Bespoke menus · Dedicated service · Cellar pairings ·
                      Discretion assured
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 section-pad bg-surface">
        <div className="container-luxury max-w-2xl text-center mx-auto">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Plan Your Evening
            </h2>
            <p className="mt-5 text-muted leading-relaxed">
              Speak with our events team to design a private dining experience
              tailored to your guests. Capacity up to 40 in our salon, or 12 at
              the chef&apos;s table.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Enquire Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`mailto:${SITE.email}`}>Email Events Team</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
