import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-40 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-suku-dark via-suku-surface to-suku-surface-light overflow-hidden">
      {/* Minimalist Background Elements */}
      <div className="absolute top-32 left-1/4 w-96 h-96 bg-suku-red/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 right-1/4 w-80 h-80 bg-suku-red/3 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-5xl mx-auto text-center">
        {/* Minimalist Badge */}
        <div className="inline-flex items-center px-6 py-3 bg-suku-surface-elevated border border-suku-border rounded-full mb-12 premium-glow">
          <Sparkles className="w-5 h-5 text-suku-red mr-3" />
          <span className="text-sm font-medium text-suku-text-secondary tracking-wide">FROM SCRIPT TO SCREEN. WITH AI.</span>
        </div>

        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-suku-text-primary mb-12 leading-[0.9] text-shadow-premium">
          Unleash the Future of{" "}
          <span className="gradient-text">
            Creativity
          </span>
        </h1>
        
        <p className="text-2xl text-suku-text-secondary mb-16 max-w-4xl mx-auto leading-relaxed font-light">
          An AI-powered creative production platform for filmmakers, authors, and storytellers. 
          Transform your imagination into reality — from first idea to final delivery.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
          <Button 
            onClick={() => scrollToSection("penora")}
            className="bg-suku-red text-white px-10 py-5 rounded-2xl text-lg font-medium hover:bg-suku-red/90 transform hover:scale-[1.02] transition-all duration-300 premium-glow-hover flex items-center group"
          >
            Start Creating with Penora
            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
          </Button>
          
          <Button 
            onClick={() => scrollToSection("features")}
            variant="outline"
            className="px-10 py-5 rounded-2xl text-lg font-medium border-2 border-suku-border text-suku-text-secondary hover:border-suku-red hover:text-suku-red hover:bg-suku-red/5 transition-all duration-300"
          >
            Explore Features
          </Button>
        </div>

        {/* Premium Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          <div className="text-center group">
            <div className="text-5xl font-bold text-suku-red mb-3 group-hover:scale-110 transition-transform duration-300">10x</div>
            <div className="text-suku-text-muted text-lg">Faster Creation</div>
          </div>
          <div className="text-center group">
            <div className="text-5xl font-bold text-suku-red mb-3 group-hover:scale-110 transition-transform duration-300">6+</div>
            <div className="text-suku-text-muted text-lg">AI-Powered Tools</div>
          </div>
          <div className="text-center group">
            <div className="text-5xl font-bold text-suku-red mb-3 group-hover:scale-110 transition-transform duration-300">100%</div>
            <div className="text-suku-text-muted text-lg">Commercial Safe</div>
          </div>
        </div>
      </div>
    </section>
  );
}