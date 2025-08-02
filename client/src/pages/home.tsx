import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import About from "@/components/about";
import Features from "@/components/features";
import Penora from "@/components/penora";
import PenoraWriter from "@/components/penora-writer";
import ImageGeneShowcase from "@/components/imagegene-showcase";
import UseCases from "@/components/use-cases";
import OurCreation from "@/components/our-creation";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-suku-black">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Features />
        <Penora />
        <PenoraWriter />
        <ImageGeneShowcase />
        <UseCases />
        <OurCreation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
