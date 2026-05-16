import type { Metadata } from "next";
import { Amatic_SC, Cabin } from "next/font/google";
import "./globals.css";

const amatic = Amatic_SC({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-amatic",
});

const cabin = Cabin({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cabin",
});

export const metadata: Metadata = {
  title: "Golden Hive | Pure Artisan Honey",
  description:
    "Small-batch raw honey from local apiaries. Wildflower, clover, and seasonal harvests — straight from the hive to your table.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${amatic.variable} ${cabin.variable} scroll-smooth`}>
      <body className="font-[family-name:var(--font-cabin)] antialiased">{children}</body>
    </html>
  );
}
