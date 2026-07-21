"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80";

export function AboutPreview() {
  return (
    <section className="py-24 md:py-32 section-pad bg-surface">
      <div className="container-luxury grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal direction="left">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={ABOUT_IMAGE}
              alt="The intimate dining room at Maison Noir"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Our Story"
            title="A Sanctuary of Taste"
            className="mb-8"
          />
          <Reveal delay={0.1}>
            <div className="space-y-5 text-muted leading-relaxed">
              <p>
                Nestled in the heart of Mayfair, Maison Noir is a fictional
                temple of contemporary European fine dining — where darkness
                becomes canvas, and every course is composed with quiet
                confidence.
              </p>
              <p>
                We believe luxury lives in restraint: in the silence between
                courses, the weight of crystal, the precision of a single herb
                placed just so. Our dining room is designed for presence —
                candlelit, intimate, and intentionally unhurried.
              </p>
              <p>
                From the first amuse-bouche to the final pour, Maison Noir
                invites you into an evening that lingers long after the last
                plate is cleared.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <Button asChild variant="outline">
              <Link href="/about">Discover Our Story</Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
