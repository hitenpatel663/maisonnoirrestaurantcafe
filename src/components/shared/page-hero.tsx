import Image from "next/image";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  className?: string;
};

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative h-[55vh] min-h-[380px] max-h-[560px] overflow-hidden",
        className
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      <div className="absolute inset-0 flex items-end section-pad pb-16 md:pb-20">
        <div className="container-luxury w-full">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-gold">
              Maison Noir
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-none">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-xl text-muted text-base md:text-lg">
                {subtitle}
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
