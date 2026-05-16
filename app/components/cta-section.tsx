"use client";

import { motion } from "motion/react";

export function CtaSection() {
  return (
    <section id="contact" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-honey-primary to-amber-800 px-8 py-14 text-center shadow-xl shadow-amber-900/25 md:px-16 md:py-20"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className="absolute inset-0 honeycomb-bg opacity-20" aria-hidden />
          <div className="relative">
            <h2 className="font-[family-name:var(--font-amatic)] text-5xl font-bold text-white md:text-6xl">
              Taste the difference
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-amber-100">
              Subscribe for 10% off your first order and early access to seasonal harvests.
            </p>
            <form
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-amber-200/70 backdrop-blur-sm transition-colors duration-200 focus:border-white/40 focus:bg-white/15 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-honey-primary transition-colors duration-200 hover:bg-honey-cream cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get 10% off
              </button>
            </form>
            <p className="mt-4 text-sm text-amber-200/80">No spam. Unsubscribe anytime.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
