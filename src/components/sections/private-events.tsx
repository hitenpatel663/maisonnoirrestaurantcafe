"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { PRIVATE_EVENTS } from "@/data/content";
import { Button } from "@/components/ui/button";

export function PrivateEvents() {
  return (
    <section className="py-24 md:py-32 section-pad bg-surface">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Private Dining"
          title="Evenings Made Exclusive"
          description="Corporate dinners, celebrations, wedding receptions, and VIP experiences — crafted with absolute discretion."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PRIVATE_EVENTS.map((event, i) => (
            <Reveal key={event.id} delay={i * 0.08}>
              <article className="group relative overflow-hidden border border-border min-h-[320px]">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h3 className="font-serif text-3xl text-foreground group-hover:text-gold transition-colors">
                    {event.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted max-w-md leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Button asChild>
            <Link href="/private-dining">Enquire Now</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
