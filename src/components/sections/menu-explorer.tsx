"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from "@/data/menu";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export function MenuExplorer({
  initialCategory = "starters",
}: {
  initialCategory?: MenuCategory;
}) {
  const [active, setActive] = useState<MenuCategory>(initialCategory);
  const items = MENU_ITEMS.filter((item) => item.category === active);

  return (
    <div>
      <Reveal>
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12"
        >
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active === cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={cn(
                "px-5 py-2.5 text-xs uppercase tracking-[0.18em] border transition-all duration-400",
                active === cat.id
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-border text-muted hover:border-gold/40 hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          role="tabpanel"
        >
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="group border border-border bg-card overflow-hidden hover:border-gold/25 transition-colors duration-500"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl text-foreground group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                  <span className="font-serif text-xl text-gold shrink-0">
                    £{item.price}
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
