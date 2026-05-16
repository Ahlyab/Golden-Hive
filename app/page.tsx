import { CtaSection } from "./components/cta-section";
import { Features } from "./components/features";
import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { Navbar } from "./components/navbar";
import { Products } from "./components/products";
import { Story } from "./components/story";
import { Testimonials } from "./components/testimonials";

export default function Home() {
  return (
    <div className="honeycomb-bg min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Products />
        <Story />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
