import { Benefits } from "@/components/benefits";
import { FAQ } from "@/components/faq";
import { Features } from "@/components/features";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Logos } from "@/components/logos";
import { Navbar } from "@/components/navbar";
import { Pricing } from "@/components/pricing";
import { Testimonials } from "@/components/testimonials";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="focus-ring sr-only left-4 top-4 z-[60] rounded-md bg-white px-3 py-2 text-sm text-foreground focus:not-sr-only focus:absolute"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Logos />
        <Features />
        <HowItWorks />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
