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
    <section id="home" className="relative pt-32 pb-40 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-suku-dark via-suku-surface to-suku-surface-light overflow-hidden">
      {/* Superior Red Glow Effects */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-suku-red/8 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px] bg-suku-red/6 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-suku-red/3 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-5xl mx-auto text-center">
        {/* Minimalist Badge */}
        <div className="inline-flex items-center px-6 py-3 bg-suku-surface-elevated border border-suku-border rounded-full mb-12 premium-glow">
          <Sparkles className="w-5 h-5 text-suku-red mr-3" />
          <span className="text-sm font-medium text-suku-text-secondary tracking-wide">FROM SCRIPT TO SCREEN. WITH AI.</span>
        </div>

        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight tracking-tight">
          Unleash the Future of{" "}
          <span className="bg-gradient-to-r from-suku-red to-red-400 bg-clip-text text-transparent">
            Creativity
          </span>
        </h1>
        
        <p className="text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
          An AI-powered creative production platform for filmmakers, authors, and storytellers. 
          Transform your imagination into reality — from first idea to final delivery.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button 
            onClick={() => scrollToSection("penora")}
            className="bg-gradient-to-r from-suku-red to-red-500 text-white px-12 py-6 rounded-2xl text-xl font-bold hover:from-red-500 hover:to-red-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-red-500/25 flex items-center group"
          >
            Start Creating with Penora
            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
          </Button>
          
          <Button 
            onClick={() => scrollToSection("features")}
            variant="outline"
            className="px-12 py-6 rounded-2xl text-xl font-bold border-2 border-suku-red text-suku-red hover:bg-suku-red hover:text-white transition-all duration-300 shadow-lg hover:shadow-red-500/20"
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