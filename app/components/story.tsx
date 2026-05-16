"use client";

import Image from "next/image";
import { motion } from "motion/react";

const commitments = [
  "Treatment-free hives since 2004",
  "Pollinator habitat restoration on partner farms",
  "Carbon-neutral shipping by 2027",
];

export function Story() {
  return (
    <section id="story" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          className="glass-card overflow-hidden rounded-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div className="grid lg:grid-cols-2">
            <div className="relative min-h-[300px] lg:min-h-full">
              <Image
                src="https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=900&q=80"
                alt="Beekeeper tending hives in a sunlit meadow"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-honey-text/70 via-honey-text/20 to-transparent lg:bg-gradient-to-r"
                aria-hidden
              />
              <p className="absolute bottom-0 left-0 right-0 p-8 font-[family-name:var(--font-amatic)] text-4xl font-bold text-white drop-shadow-sm md:text-5xl lg:hidden">
                Three generations in the Willamette Valley
              </p>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <h2 className="font-[family-name:var(--font-amatic)] text-5xl font-bold text-honey-text">
                Our story
              </h2>
              <p className="mt-6 leading-relaxed text-honey-muted">
                Golden Hive began in 1987 when Elena Vasquez placed her first hives among
                wild blackberry brambles. Today her granddaughter Mara leads twelve family
                apiaries committed to treatment-free beekeeping and regenerative land practices.
              </p>
              <p className="mt-4 leading-relaxed text-honey-muted">
                Great honey speaks for itself. Every batch is lab-tested for purity and bottled
                within miles of where the bees foraged.
              </p>
              <ul className="mt-8 space-y-3">
                {commitments.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-honey-text"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-honey-secondary"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
