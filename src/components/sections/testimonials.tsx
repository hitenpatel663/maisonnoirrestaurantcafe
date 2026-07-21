"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { TESTIMONIALS } from "@/data/content";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [next]);

  const current = TESTIMONIALS[index];

  return (
    <section className="py-24 md:py-32 section-pad bg-background">
      <div className="container-luxury max-w-4xl">
        <SectionHeading eyebrow="Guest Voices" title="Words of Distinction" />

        <div className="relative border border-border bg-card px-8 py-12 md:px-16 md:py-16 text-center">
          <span
            aria-hidden
            className="font-serif text-8xl md:text-9xl text-gold/20 absolute top-4 left-6 leading-none select-none"
          >
            “
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-gold text-gold"
                  />
                ))}
              </div>
              <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground leading-snug">
                {current.quote}
              </blockquote>
              <footer className="mt-8">
                <cite className="not-italic">
                  <span className="block text-sm uppercase tracking-[0.2em] text-gold">
                    {current.author}
                  </span>
                  <span className="mt-2 block text-sm text-muted">
                    {current.role}
                  </span>
                </cite>
              </footer>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="h-10 w-10 border border-border text-muted hover:text-gold hover:border-gold/40 transition-colors flex items-center justify-center"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 transition-all duration-300 ${
                    i === index ? "w-8 bg-gold" : "w-1.5 bg-border hover:bg-muted"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="h-10 w-10 border border-border text-muted hover:text-gold hover:border-gold/40 transition-colors flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
