"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { SIGNATURE_DISHES } from "@/data/menu";
import { Button } from "@/components/ui/button";

export function SignatureDishes() {
  return (
    <section className="py-24 md:py-32 section-pad bg-background">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Signature"
          title="Dishes of Distinction"
          description="A curated selection from our seasonal tasting journey — each plate refined, intentional, and unforgettable."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.slice(0, 6).map((dish, i) => (
            <Reveal key={dish.id} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-card border border-border overflow-hidden"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-4 right-4 font-serif text-2xl text-gold">
                    £{dish.price}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-foreground group-hover:text-gold transition-colors duration-300">
                    {dish.name}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <Button asChild variant="outline">
            <Link href="/menu">View Full Menu</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
