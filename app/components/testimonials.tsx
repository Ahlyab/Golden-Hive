"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    quote:
      "The wildflower honey tastes like standing in a meadow. I've cancelled every grocery-store subscription.",
    name: "Sarah M.",
    location: "Portland, OR",
  },
  {
    quote:
      "Sent a gift box to clients — everyone asked where it came from. The packaging alone feels premium.",
    name: "James T.",
    location: "Austin, TX",
  },
  {
    quote:
      "Finally honey that crystallizes naturally. The buckwheat is unlike anything else.",
    name: "Priya K.",
    location: "Chicago, IL",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 md:py-28" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            id="reviews-heading"
            className="font-[family-name:var(--font-amatic)] text-5xl font-bold text-honey-text md:text-6xl"
          >
            Loved by honey enthusiasts
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-honey-muted">
            Over 2,400 five-star reviews from home cooks, chefs, and gift-givers.
          </p>
        </motion.div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.li
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <blockquote className="glass-card flex h-full flex-col rounded-2xl p-8">
                <motion.div
                  className="flex gap-0.5 text-honey-secondary"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </motion.div>
                <p className="mt-5 flex-1 leading-relaxed text-honey-text">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-honey-primary/10 pt-5">
                  <cite className="not-italic">
                    <span className="font-semibold text-honey-text">{review.name}</span>
                    <span className="mt-0.5 block text-sm text-honey-muted">
                      {review.location}
                    </span>
                  </cite>
                </footer>
              </blockquote>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
