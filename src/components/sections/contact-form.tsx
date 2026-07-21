"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormValues } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/shared/reveal";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <Reveal>
        <div className="border border-gold/30 bg-card p-10 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
            Sent
          </p>
          <h3 className="font-serif text-3xl text-foreground">
            Message received
          </h3>
          <p className="mt-3 text-muted text-sm">
            We will respond within one business day.
          </p>
          <Button
            className="mt-6"
            variant="outline"
            size="sm"
            onClick={() => setSubmitted(false)}
          >
            Send Another
          </Button>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border border-border bg-card p-8 space-y-5"
        noValidate
      >
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input id="contact-name" {...register("name")} />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="contact-email">Email</Label>
          <Input id="contact-email" type="email" {...register("email")} />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="contact-subject">Subject</Label>
          <Input id="contact-subject" {...register("subject")} />
          {errors.subject && (
            <p className="mt-1.5 text-xs text-red-400">
              {errors.subject.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="contact-message">Message</Label>
          <Textarea id="contact-message" {...register("message")} />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-400">
              {errors.message.message}
            </p>
          )}
        </div>
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </Reveal>
  );
}
