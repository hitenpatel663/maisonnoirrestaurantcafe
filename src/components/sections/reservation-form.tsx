"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  reservationSchema,
  type ReservationFormValues,
} from "@/lib/validations";
import { GUEST_OPTIONS, TIME_SLOTS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Reveal } from "@/components/shared/reveal";

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <Reveal>
        <div className="border border-gold/30 bg-card p-10 md:p-14 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            Confirmed
          </p>
          <h3 className="font-serif text-3xl md:text-4xl text-foreground">
            Your request has been received
          </h3>
          <p className="mt-4 text-muted max-w-md mx-auto">
            Our reservations team will contact you shortly to confirm your
            table at Maison Noir.
          </p>
          <Button
            className="mt-8"
            variant="outline"
            onClick={() => setSubmitted(false)}
          >
            Make Another Reservation
          </Button>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border border-border bg-card p-8 md:p-12 space-y-6"
        noValidate
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Full name" {...register("name")} />
            {errors.name && (
              <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+44 ..."
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-red-400">{errors.phone.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="guests">Guests</Label>
            <Select id="guests" defaultValue="" {...register("guests")}>
              <option value="" disabled>
                Select guests
              </option>
              {GUEST_OPTIONS.map((g) => (
                <option key={g} value={g}>
                  {g} {g === "1" ? "Guest" : "Guests"}
                </option>
              ))}
            </Select>
            {errors.guests && (
              <p className="mt-1.5 text-xs text-red-400">
                {errors.guests.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" {...register("date")} />
            {errors.date && (
              <p className="mt-1.5 text-xs text-red-400">{errors.date.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="time">Time</Label>
            <Select id="time" defaultValue="" {...register("time")}>
              <option value="" disabled>
                Select time
              </option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
            {errors.time && (
              <p className="mt-1.5 text-xs text-red-400">{errors.time.message}</p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="specialRequest">Special Request</Label>
          <Textarea
            id="specialRequest"
            placeholder="Dietary requirements, celebrations, seating preferences..."
            {...register("specialRequest")}
          />
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Request Reservation"}
        </Button>
      </form>
    </Reveal>
  );
}
