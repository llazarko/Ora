import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStrip from "@/components/BrandStrip";
import CollectionSection from "@/components/CollectionSection";
import FeaturedWatch from "@/components/FeaturedWatch";
import Craftsmanship from "@/components/Craftsmanship";
import JournalPreview from "@/components/JournalPreview";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/ScrollEffects";

export default function Home() {
  return (
    <>
      <ScrollEffects />
      <Navbar />
      <main>
        <Hero />
        <BrandStrip />
        <CollectionSection />
        <FeaturedWatch />
        <Craftsmanship />
        <JournalPreview />
        <section className="closing-cta">
          <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h2>Find the watch<br /><em>that feels like you.</em></h2>
          <a className="button button-gold" href="#collections">Explore all watches <span>↗</span></a>
        </section>
      </main>
      <Footer />
    </>
  );
}
