"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ProductCard, type HoneyProduct } from "./product-card";

const products: HoneyProduct[] = [
  {
    name: "Wildflower Reserve",
    category: "Single-origin",
    description: "Floral, complex, late-summer meadow harvest.",
    size: "12 oz jar",
    price: 18,
    badge: "Best seller",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1726743622090-abfc4a91f80b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&q=80",
  },
  {
    name: "Clover Classic",
    category: "Everyday",
    description: "Mild, creamy sweetness for tea and toast.",
    size: "16 oz jar",
    price: 16,
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1673505276422-01702bc4809b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&q=80",
  },
  {
    name: "Orange Blossom",
    category: "Seasonal",
    description: "Citrus lift from coastal spring groves.",
    size: "12 oz jar",
    price: 22,
    badge: "Seasonal",
    imageUrl:
      "https://images.unsplash.com/photo-1471943311424-646960669fbc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&q=80",
  },
  {
    name: "Buckwheat Dark",
    category: "Limited",
    description: "Bold, malty finish with iron-rich depth.",
    size: "8 oz jar",
    price: 24,
    badge: "Limited",
    imageUrl:
      "https://images.unsplash.com/photo-1536788567643-8c2368376526?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&q=80",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export function Products() {
  return (
    <section id="products" className="py-20 md:py-28">
      <motion.div
        className="mx-auto max-w-6xl px-4 md:px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={container}
      >
        <motion.div variants={item as any} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <motion.div>
            <h2 className="font-[family-name:var(--font-amatic)] text-5xl font-bold text-honey-text md:text-6xl">
              Shop the collection
            </h2>
            <p className="mt-3 max-w-lg text-lg text-honey-muted">
              Limited seasonal runs. When a harvest sells out, it&apos;s gone until next year.
            </p>
          </motion.div>
          <Link
            href="#contact"
            className="text-sm font-semibold text-honey-primary underline-offset-4 transition-colors duration-200 hover:text-[#92400e] hover:underline cursor-pointer"
          >
            Custom gift boxes →
          </Link>
        </motion.div>

        <motion.ul
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
        >
          {products.map((product) => (
            <motion.li key={product.name} variants={item as any}>
              <ProductCard {...product} />
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
