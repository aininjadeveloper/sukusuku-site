import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Penora from "@/components/penora";
import UseCases from "@/components/use-cases";
import OurCreation from "@/components/our-creation";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Penora />
        <UseCases />
        <OurCreation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
