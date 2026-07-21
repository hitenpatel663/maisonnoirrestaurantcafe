"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { InstagramIcon, FacebookIcon } from "@/components/shared/social-icons";
import { newsletterSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = newsletterSchema.safeParse({ email });
    if (!result.success) {
      setStatus("error");
      setError(result.error.issues[0]?.message ?? "Invalid email");
      return;
    }
    setStatus("success");
    setError("");
    setEmail("");
  };

  return (
    <footer className="border-t border-border bg-surface">
      <div className="section-pad container-luxury py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="font-serif text-3xl tracking-[0.08em] text-foreground"
            >
              {SITE.name}
            </Link>
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
              {SITE.tagline}
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-muted hover:text-gold transition-colors"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-muted hover:text-gold transition-colors"
              >
                <FacebookIcon size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-5">
              Visit
            </h3>
            <address className="not-italic text-sm text-muted leading-relaxed space-y-2">
              <p>{SITE.address}</p>
              <p>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="hover:text-gold transition-colors"
                >
                  {SITE.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-gold transition-colors"
                >
                  {SITE.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-5">
              Newsletter
            </h3>
            <p className="text-sm text-muted mb-4">
              Seasonal menus, private events, and invitations.
            </p>
            <form onSubmit={onSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus("idle");
                }}
                aria-label="Email for newsletter"
              />
              <Button type="submit" className="w-full" size="sm">
                Subscribe
              </Button>
              {status === "success" && (
                <p className="text-xs text-success">Thank you for subscribing.</p>
              )}
              {status === "error" && (
                <p className="text-xs text-red-400">{error}</p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-xs text-muted tracking-wide">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>Mayfair, London · Contemporary European Fine Dining</p>
        </div>
      </div>
    </footer>
  );
}
