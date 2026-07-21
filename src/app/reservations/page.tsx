import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { ReservationForm } from "@/components/sections/reservation-form";
import { Reveal } from "@/components/shared/reveal";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve your table at Maison Noir in Mayfair. Limited seating for an evening of contemporary European fine dining.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        title="Reservations"
        subtitle="Secure your place for an evening beyond ordinary."
        image="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Fine dining reservation ambiance"
      />

      <section className="py-20 md:py-28 section-pad bg-background">
        <div className="container-luxury grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.35em] text-gold mb-4">
                Before You Arrive
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-snug">
                A few notes on dining with us
              </h2>
              <ul className="mt-8 space-y-5 text-sm text-muted leading-relaxed">
                <li className="border-b border-border pb-5">
                  We kindly request smart attire — elegance is part of the
                  evening.
                </li>
                <li className="border-b border-border pb-5">
                  Tables are held for 15 minutes past the reserved time.
                </li>
                <li className="border-b border-border pb-5">
                  Dietary requirements are welcomed with advance notice.
                </li>
                <li>
                  For parties of 9 or more, please contact{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-gold hover:underline"
                  >
                    {SITE.email}
                  </a>
                  .
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ReservationForm />
          </div>
        </div>
      </section>
    </>
  );
}
