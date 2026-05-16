"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Hexagon, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#products", label: "Shop" },
  { href: "#story", label: "Our Story" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 px-4"
    >
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-5 py-3 transition-shadow duration-200",
          "bg-[var(--honey-glass)] backdrop-blur-md",
          scrolled
            ? "border-honey-primary/25 shadow-lg shadow-amber-900/10"
            : "border-honey-primary/15 shadow-sm shadow-amber-900/5",
        )}
        aria-label="Main navigation"
      >
        <Link
          href="#"
          className="flex items-center gap-2.5 text-honey-text transition-colors duration-200 hover:text-honey-primary cursor-pointer"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-honey-cream text-honey-primary">
            <Hexagon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <span className="font-[family-name:var(--font-amatic)] text-3xl font-bold leading-none">
            Golden Hive
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-honey-muted transition-colors duration-200 hover:text-honey-primary cursor-pointer"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#products"
          className="hidden rounded-full bg-honey-cta px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-amber-900/20 transition-colors duration-200 hover:bg-[#a16207] cursor-pointer md:inline-flex"
        >
          Shop Honey
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-honey-text transition-colors duration-200 hover:bg-honey-cream cursor-pointer md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-card mx-auto mt-2 max-w-6xl rounded-2xl p-4 shadow-lg md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-honey-muted transition-colors duration-200 hover:bg-honey-cream hover:text-honey-primary cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="#products"
                  className="block rounded-full bg-honey-cta px-4 py-3 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#a16207] cursor-pointer"
                  onClick={() => setOpen(false)}
                >
                  Shop Honey
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
