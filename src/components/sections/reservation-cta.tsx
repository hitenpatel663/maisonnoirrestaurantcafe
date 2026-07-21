"use client";

import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function ReservationCta() {
  return (
    <section className="relative py-28 md:py-36 section-pad overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=2000&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-background/80" />
      <div className="relative container-luxury text-center max-w-3xl mx-auto">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">
            Reservations
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1]">
            Begin Your Evening
          </h2>
          <p className="mt-5 text-muted text-base md:text-lg leading-relaxed">
            Tables are limited. Secure your place for an evening of contemporary
            European cuisine in the heart of Mayfair.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/reservations">Reserve a Table</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
