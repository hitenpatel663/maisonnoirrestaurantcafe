"use client";

import {
  Leaf,
  DoorOpen,
  Award,
  Wine,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { EXPERIENCES } from "@/data/content";

const ICONS: Record<string, LucideIcon> = {
  leaf: Leaf,
  door: DoorOpen,
  award: Award,
  wine: Wine,
  sparkles: Sparkles,
};

export function DiningExperience() {
  return (
    <section className="py-24 md:py-32 section-pad bg-surface">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="The Experience"
          title="Crafted for the Senses"
          description="Five pillars that define every evening at Maison Noir."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {EXPERIENCES.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Sparkles;
            return (
              <Reveal key={item.id} delay={i * 0.07}>
                <article className="group h-full border border-border bg-card p-6 md:p-7 transition-all duration-500 hover:border-gold/30 hover:-translate-y-1">
                  <Icon
                    className="text-gold mb-5 transition-transform duration-500 group-hover:scale-110"
                    size={28}
                    strokeWidth={1.25}
                  />
                  <h3 className="font-serif text-xl text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
