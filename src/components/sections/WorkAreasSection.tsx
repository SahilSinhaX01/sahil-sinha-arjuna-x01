"use client";

import React from "react";
import { Compass } from "lucide-react";
import { profile } from "@/data/profile";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import {
  OffersCarousel,
  type CarouselItem,
} from "@/components/ui/offers-carousel";

export function WorkAreasSection() {
  const scrollToContact = (topicPrompt?: string) => {
    if (topicPrompt) {
      window.dispatchEvent(
        new CustomEvent("sahil:prefill-contact", { detail: topicPrompt })
      );
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const carouselItems: CarouselItem[] = profile.workAreas.map((area) => ({
    id: area.slug,
    imageUrl: area.imageUrl,
    imageAlt: `${area.title} domain illustration`,
    title: area.title,
    subtitle: area.description,
    badge: area.number,
    highlight: area.highlight,
    tags: area.tags,
    ctaLabel: "Collaborate on this",
    topicPrompt: area.topicPrompt,
  }));

  return (
    <section
      id="work-areas"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-24 lg:px-8"
    >
      <FadeUp>
        <OffersCarousel
          offerIcon={
            <Compass className="h-3.5 w-3.5 text-[#ff6a1a]" aria-hidden="true" />
          }
          offerEyebrow="What I work on"
          offerTitle="Domains I"
          offerAccentWord="explore"
          offerSubtitle="Four areas where coursework, research internships, and hands-on engineering overlap."
          ctaText="Collaborate"
          onCtaClick={() => scrollToContact()}
          onItemClick={(item) => scrollToContact(item.topicPrompt)}
          items={carouselItems}
        />
      </FadeUp>
    </section>
  );
}
