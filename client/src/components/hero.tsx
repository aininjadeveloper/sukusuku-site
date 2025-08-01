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
    <section id="home" className="relative pt-24 pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-suku-dark via-gray-900 to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-600/5 rounded-full blur-3xl opacity-60"></div>
      
      <div className="relative max-w-6xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 bg-red-900/20 border border-red-500/30 rounded-full mb-8 glass-effect">
          <Sparkles className="w-4 h-4 text-suku-red mr-2" />
          <span className="text-sm font-medium text-suku-red">From Script to Screen. With AI.</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight text-shadow">
          Unleash the Future of{" "}
          <span className="text-suku-red bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">
            Creativity
          </span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
          An AI-powered creative production platform for filmmakers, authors, and storytellers. 
          Transform your imagination into reality — from first idea to final delivery.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            onClick={() => scrollToSection("penora")}
            className="bg-suku-red text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center group"
          >
            Start Creating with Penora
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
          
          <Button 
            onClick={() => scrollToSection("features")}
            variant="outline"
            className="px-8 py-4 rounded-full text-lg font-semibold border-2 border-gray-600 text-gray-300 hover:border-suku-red hover:text-suku-red hover:bg-red-900/10 transition-all duration-200"
          >
            Explore Features
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-suku-red mb-2">10x</div>
            <div className="text-gray-400">Faster Creation</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-suku-red mb-2">6+</div>
            <div className="text-gray-400">AI-Powered Tools</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-suku-red mb-2">100%</div>
            <div className="text-gray-400">Commercial Safe</div>
          </div>
        </div>
      </div>
    </section>
  );
}