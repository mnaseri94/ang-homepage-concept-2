import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IntroStatement from "@/components/IntroStatement";
import PillarTiles from "@/components/PillarTiles";
import CTABand from "@/components/CTABand";
import Products from "@/components/Products";
import FocusOn from "@/components/FocusOn";
import ApplicationsShowcase from "@/components/ApplicationsShowcase";
import ManufacturingBanner from "@/components/ManufacturingBanner";
import Resources from "@/components/Resources";
import About from "@/components/About";
import Contact from "@/components/Contact";
import NewsletterBand from "@/components/NewsletterBand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <IntroStatement />
        <PillarTiles />
        <CTABand />
        <Products />
        <FocusOn />
        <ApplicationsShowcase />
        <ManufacturingBanner />
        <Resources />
        <About />
        <Contact />
        <NewsletterBand />
      </main>
      <Footer />
    </>
  );
}
