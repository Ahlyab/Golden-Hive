import Link from "next/link";
import { Hexagon } from "lucide-react";

const footerLinks = {
  Shop: ["All honey", "Gift boxes", "Subscriptions", "Wholesale"],
  Company: ["Our story", "Apiary partners", "Sustainability", "Careers"],
  Help: ["Shipping", "Returns", "FAQ", "Contact"],
};

export function Footer() {
  return (
    <footer className="border-t border-honey-primary/10 bg-honey-cream/50 py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-honey-text transition-colors duration-200 hover:text-honey-primary cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-honey-primary shadow-sm">
                <Hexagon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="font-[family-name:var(--font-amatic)] text-3xl font-bold">
                Golden Hive
              </span>
            </Link>
            <p className="mt-4 max-w-xs leading-relaxed text-honey-muted">
              Pure artisan honey from family apiaries across the Pacific Northwest and beyond.
            </p>
            <p className="mt-6 text-sm text-honey-muted">
              hello@goldenhive.com
              <br />
              Eugene, Oregon
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-honey-text">
                {title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-honey-muted transition-colors duration-200 hover:text-honey-primary cursor-pointer"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-honey-primary/10 pt-8 text-sm text-honey-muted md:flex-row">
          <p>© {new Date().getFullYear()} Golden Hive. All rights reserved.</p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="transition-colors duration-200 hover:text-honey-primary cursor-pointer"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="transition-colors duration-200 hover:text-honey-primary cursor-pointer"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
