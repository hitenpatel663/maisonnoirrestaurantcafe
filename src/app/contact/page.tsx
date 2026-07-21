import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContactForm } from "@/components/sections/contact-form";
import { Reveal } from "@/components/shared/reveal";
import { InstagramIcon, FacebookIcon } from "@/components/shared/social-icons";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Maison Noir in Mayfair, London — opening hours, location, phone, and email for reservations and enquiries.",
};

const HOURS = [
  { day: "Monday", hours: SITE.hours.monday },
  { day: "Tuesday", hours: SITE.hours.tuesday },
  { day: "Wednesday", hours: SITE.hours.wednesday },
  { day: "Thursday", hours: SITE.hours.thursday },
  { day: "Friday", hours: SITE.hours.friday },
  { day: "Saturday", hours: SITE.hours.saturday },
  { day: "Sunday", hours: SITE.hours.sunday },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        subtitle="We look forward to welcoming you to Mayfair."
        image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Maison Noir entrance ambiance"
      />

      <section className="py-20 md:py-28 section-pad bg-background">
        <div className="container-luxury grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-10">
            <Reveal>
              <div className="flex gap-4">
                <MapPin className="text-gold shrink-0 mt-1" size={20} strokeWidth={1.25} />
                <div>
                  <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-2">
                    Address
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    {SITE.address}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex gap-4">
                <Phone className="text-gold shrink-0 mt-1" size={20} strokeWidth={1.25} />
                <div>
                  <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-2">
                    Phone
                  </h3>
                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className="text-foreground hover:text-gold transition-colors"
                  >
                    {SITE.phone}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex gap-4">
                <Mail className="text-gold shrink-0 mt-1" size={20} strokeWidth={1.25} />
                <div>
                  <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-2">
                    Email
                  </h3>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-foreground hover:text-gold transition-colors"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="flex gap-4">
                <Clock className="text-gold shrink-0 mt-1" size={20} strokeWidth={1.25} />
                <div className="flex-1">
                  <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
                    Opening Hours
                  </h3>
                  <ul className="space-y-2.5">
                    {HOURS.map((row) => (
                      <li
                        key={row.day}
                        className="flex justify-between gap-4 text-sm border-b border-border pb-2.5"
                      >
                        <span className="text-muted">{row.day}</span>
                        <span className="text-foreground text-right">
                          {row.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex gap-4 pt-2">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="h-11 w-11 border border-border flex items-center justify-center text-muted hover:text-gold hover:border-gold/40 transition-colors"
                >
                  <InstagramIcon size={18} />
                </a>
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="h-11 w-11 border border-border flex items-center justify-center text-muted hover:text-gold hover:border-gold/40 transition-colors"
                >
                  <FacebookIcon size={18} />
                </a>
              </div>
            </Reveal>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="section-pad pb-24">
        <Reveal className="container-luxury">
          <div className="relative w-full aspect-[21/9] min-h-[280px] overflow-hidden border border-border bg-card">
            <iframe
              title="Maison Noir location map — Mayfair, London"
              src="https://maps.google.com/maps?q=Berkeley%20Square%20Mayfair%20London&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 h-full w-full grayscale invert-[0.9] contrast-125 opacity-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
