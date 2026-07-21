"use client";

import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { CHEF } from "@/data/content";

export function ChefSection() {
  return (
    <section className="py-24 md:py-32 section-pad bg-background">
      <div className="container-luxury grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <Reveal className="lg:col-span-5" direction="left">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={CHEF.image}
              alt={`Chef ${CHEF.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">
              The Kitchen
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1]">
              Chef {CHEF.name}
            </h2>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted">
              {CHEF.title}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l border-gold/50 pl-6 font-serif text-2xl md:text-3xl text-foreground/90 leading-snug">
              “{CHEF.philosophy}”
            </blockquote>
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
              Recognition
            </p>
            <ul className="space-y-3">
              {CHEF.awards.map((award) => (
                <li
                  key={award}
                  className="flex items-start gap-3 text-sm text-muted"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {award}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
