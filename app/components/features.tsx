"use client";

import { motion } from "motion/react";
import { Droplets, Leaf, Truck } from "lucide-react";

const features = [
  {
    icon: Droplets,
    title: "Raw & unheated",
    description:
      "Never pasteurized. Honey stays below 95°F so enzymes, pollen, and flavor stay intact.",
  },
  {
    icon: Leaf,
    title: "Single-origin harvests",
    description:
      "Each jar traces to one apiary and one bloom — wildflower, clover, or seasonal specialty.",
  },
  {
    icon: Truck,
    title: "Shipped with care",
    description:
      "Glass jars in recyclable cushioning. Free shipping on orders over $45 nationwide.",
  },
];

export function Features() {
  return (
    <section className="py-20 md:py-28" aria-labelledby="features-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2
            id="features-heading"
            className="font-[family-name:var(--font-amatic)] text-5xl font-bold text-honey-text md:text-6xl"
          >
            Why Golden Hive?
          </h2>
          <p className="mt-4 text-lg text-honey-muted">
            From hive to home — transparency at every step.
          </p>
        </motion.div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <motion.li
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <article className="glass-card group h-full rounded-2xl p-8 transition-colors duration-200 hover:border-honey-primary/35">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-cream text-honey-primary transition-colors duration-200 group-hover:bg-honey-primary group-hover:text-white">
                  <feature.icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-honey-text">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-honey-muted">{feature.description}</p>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
