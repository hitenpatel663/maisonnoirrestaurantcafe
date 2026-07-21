"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_IMAGES, type GalleryImage } from "@/data/content";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [active, setActive] = useState<GalleryImage | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const open = (image: GalleryImage, index: number) => {
    setActive(image);
    setActiveIndex(index);
  };

  const close = useCallback(() => setActive(null), []);

  const next = useCallback(() => {
    const nextIndex = (activeIndex + 1) % GALLERY_IMAGES.length;
    setActiveIndex(nextIndex);
    setActive(GALLERY_IMAGES[nextIndex]);
  }, [activeIndex]);

  const prev = useCallback(() => {
    const prevIndex =
      (activeIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    setActiveIndex(prevIndex);
    setActive(GALLERY_IMAGES[prevIndex]);
  }, [activeIndex]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, next, prev]);

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {GALLERY_IMAGES.map((image, i) => (
          <Reveal key={image.id} delay={i * 0.05} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => open(image, i)}
              className="group relative block w-full overflow-hidden text-left"
              aria-label={`View ${image.alt}`}
            >
              <div
                className={cn(
                  "relative",
                  image.span === "tall" && "aspect-[3/4]",
                  image.span === "wide" && "aspect-[16/10]",
                  (!image.span || image.span === "normal") && "aspect-square"
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/25 transition-colors duration-500" />
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 text-muted hover:text-gold transition-colors z-10"
            >
              <X size={28} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-4 md:left-8 text-muted hover:text-gold transition-colors z-10"
            >
              <ChevronLeft size={36} />
            </button>

            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-5xl aspect-[16/10]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-4 md:right-8 text-muted hover:text-gold transition-colors z-10"
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
