"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="card-matte p-8 text-center">
        <h3 className="font-sans text-2xl text-warm-white">
          Message Received
        </h3>
        <p className="mt-2 text-metallic">
          Our team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-matte space-y-6 p-6 md:p-8">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-warm-white">
            Name
          </label>
          <Input id="name" name="name" placeholder="Your name" required />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium text-warm-white">
            Phone
          </label>
          <Input id="phone" name="phone" type="tel" placeholder="+91 ..." />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-warm-white">
          Email
        </label>
        <Input id="email" name="email" type="email" placeholder="you@example.com" required />
      </div>
      <div className="space-y-2">
        <label htmlFor="service" className="text-sm font-medium text-warm-white">
          Service Interested In
        </label>
        <Input id="service" name="service" placeholder="e.g. LED lighting, seat covers" />
      </div>
      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-warm-white">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your car and what you need..."
          className="flex w-full rounded border border-metallic/30 bg-graphite-soft px-3 py-2 text-sm text-warm-white placeholder:text-metallic/60 focus:border-electric-blue focus:outline-none focus:ring-1 focus:ring-electric-blue"
        />
      </div>
      <Button
        type="submit"
        className="btn-liquid w-full bg-electric-blue text-white hover:bg-electric-blue-bright"
      >
        Send Enquiry
      </Button>
    </form>
  );
}
