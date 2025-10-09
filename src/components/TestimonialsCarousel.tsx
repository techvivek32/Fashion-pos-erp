"use client";

import TestimonialCard from "@/components/TestimonialCard";

type Testimonial = {
  quote: string;
  author: string;
  role: string;
  image: string;
};

// Continuous marquee-style carousel for a smooth, luminous flow
export default function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const items = [...testimonials, ...testimonials];

  return (
    <div className="relative overflow-hidden">
      {/* Edge masks for a soft luminous fade */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10 marquee-mask-left" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10 marquee-mask-right" />

      <div className="flex gap-6 animate-marquee will-change-transform">
        {items.map((t, idx) => (
          <div
            key={idx}
            className="basis-[85%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4 shrink-0"
          >
            <TestimonialCard quote={t.quote} author={t.author} role={t.role} image={t.image} />
          </div>
        ))}
      </div>
    </div>
  );
}