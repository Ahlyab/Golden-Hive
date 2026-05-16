"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { Heart, ShoppingCart, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HoneyProduct {
  name: string;
  category: string;
  description: string;
  size: string;
  price: number;
  imageUrl: string;
  badge?: string;
}

export function ProductCard({
  name,
  category,
  description,
  size,
  price,
  imageUrl,
  badge,
}: HoneyProduct) {
  const [saved, setSaved] = useState(false);
  const [cartState, setCartState] = useState<"idle" | "loading" | "done">("idle");

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartState !== "idle") return;
    setCartState("loading");
    setTimeout(() => {
      setCartState("done");
      setTimeout(() => setCartState("idle"), 2000);
    }, 700);
  };

  return (
    <motion.article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-honey-primary/15",
        "bg-[var(--honey-glass)] backdrop-blur-sm transition-shadow duration-200",
        "hover:shadow-lg hover:shadow-amber-900/10 hover:border-honey-primary/30",
      )}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      <a href="#products" className="block cursor-pointer">
        <motion.div className="relative aspect-square overflow-hidden">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {badge && (
            <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-honey-text shadow-sm">
              {badge}
            </span>
          )}
        </motion.div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-honey-primary">
            {category}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-honey-text">{name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-honey-muted">{description}</p>
          <p className="mt-2 text-xs font-medium text-honey-muted">{size}</p>
        </div>
      </a>

      <button
        type="button"
        className={cn(
          "absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full",
          "bg-white/90 backdrop-blur-sm shadow-sm transition-all duration-200 cursor-pointer",
          "opacity-0 group-hover:opacity-100 focus-visible:opacity-100",
          saved && "text-rose-600 opacity-100",
        )}
        aria-label={saved ? "Remove from favorites" : "Save product"}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setSaved(!saved);
        }}
      >
        <Heart className={cn("h-4 w-4", saved && "fill-current")} />
      </button>

      <div className="flex items-center justify-between gap-3 border-t border-honey-primary/10 p-5 pt-0">
        <span className="text-xl font-bold text-honey-text">${price.toFixed(2)}</span>
        <button
          type="button"
          onClick={addToCart}
          disabled={cartState === "loading"}
          className="inline-flex items-center gap-2 rounded-full bg-honey-cta px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#a16207] disabled:opacity-80 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey-primary"
        >
          {cartState === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
          {cartState === "done" && <Check className="h-4 w-4" />}
          {cartState === "idle" && <ShoppingCart className="h-4 w-4" />}
          {cartState === "loading"
            ? "Adding…"
            : cartState === "done"
              ? "Added"
              : "Add to cart"}
        </button>
      </div>
    </motion.article>
  );
}
