"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Droplets } from "lucide-react";

const stats = [
  { value: "12+", label: "Partner apiaries" },
  { value: "100%", label: "Raw & unfiltered" },
  { value: "4.9", label: "Average rating" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <motion.div
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-honey-secondary/25 blur-3xl"
        aria-hidden
        animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.35, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-honey-primary/20 blur-3xl"
        aria-hidden
        animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="mx-auto max-w-6xl px-4 md:px-6"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <motion.div className="glass-card overflow-hidden rounded-3xl border border-honey-primary/20 bg-gradient-to-br from-white/70 to-honey-cream/40 p-6 md:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-honey-primary/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-honey-muted">
                <Droplets className="h-3.5 w-3.5 text-honey-secondary" aria-hidden />
                Small-batch · Raw · Unfiltered
              </span>

              <h1 className="mt-5 font-[family-name:var(--font-amatic)] text-6xl font-bold leading-[0.95] text-honey-text sm:text-7xl md:text-8xl">
                Nature&apos;s gold,
                <span className="block bg-gradient-to-r from-honey-primary to-honey-cta bg-clip-text text-transparent">
                  straight from the hive
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-relaxed text-honey-muted">
                Golden Hive partners with family apiaries for raw, single-origin honey —
                never heated above hive temperature, never blended with syrups.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#products"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-honey-cta px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-amber-900/20 transition-colors duration-200 hover:bg-[#a16207] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey-primary"
                >
                  Explore Our Honey
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#story"
                  className="inline-flex items-center justify-center rounded-full border border-honey-primary/25 bg-white/70 px-8 py-3.5 text-base font-semibold text-honey-text transition-colors duration-200 hover:border-honey-primary/40 hover:bg-white cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey-primary"
                >
                  Meet the Beekeepers
                </Link>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-honey-primary/15 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-[family-name:var(--font-amatic)] text-4xl font-bold text-honey-primary">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-sm text-honey-muted">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <motion.div
                className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl shadow-amber-900/15"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1679941060882-f21c7a51330c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG9uZXklMjBmYXJtfGVufDB8fDB8fHww?w=800&q=80"
                  alt="Golden honey dripping from a wooden dipper"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-honey-text/50 via-transparent to-transparent"
                  aria-hidden
                />
              </motion.div>
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-honey-primary/15 bg-white/90 px-5 py-2 text-sm font-semibold text-honey-text shadow-md backdrop-blur-sm">
                Harvested Spring 2026
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
