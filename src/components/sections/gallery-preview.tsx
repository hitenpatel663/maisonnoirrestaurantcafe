"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { GALLERY_IMAGES } from "@/data/content";
import { Button } from "@/components/ui/button";

export function GalleryPreview() {
  const images = GALLERY_IMAGES.slice(0, 6);

  return (
    <section className="py-24 md:py-32 section-pad bg-background">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments in Light & Shadow"
          description="A glimpse into the dining room, the kitchen, and the plates that define Maison Noir."
        />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((image, i) => (
            <Reveal key={image.id} delay={i * 0.06} className="break-inside-avoid">
              <Link
                href="/gallery"
                className="group relative block overflow-hidden"
              >
                <div
                  className={
                    image.span === "tall"
                      ? "relative aspect-[3/4]"
                      : image.span === "wide"
                        ? "relative aspect-[16/10]"
                        : "relative aspect-square"
                  }
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-500" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Button asChild variant="outline">
            <Link href="/gallery">View Gallery</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
