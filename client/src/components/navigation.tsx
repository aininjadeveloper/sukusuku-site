import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-suku-dark/90 backdrop-blur-xl border-b border-suku-border/50 premium-glow" : "bg-suku-dark/80 backdrop-blur-xl"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Premium Logo */}
          <div className="flex-shrink-0 flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-suku-red to-red-600 rounded-xl flex items-center justify-center premium-glow">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <button 
              onClick={() => scrollToSection("home")}
              className="text-2xl font-bold text-suku-text-primary hover:text-suku-red transition-colors duration-300 tracking-tight"
            >
              SukuSuku.ai
            </button>
          </div>

          {/* Premium Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-10">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-suku-text-secondary hover:text-suku-red transition-all duration-300 font-medium text-lg tracking-wide hover:scale-105"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-suku-text-secondary hover:text-suku-red transition-all duration-300 font-medium text-lg tracking-wide hover:scale-105"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("features")}
                className="text-suku-text-secondary hover:text-suku-red transition-all duration-300 font-medium text-lg tracking-wide hover:scale-105"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("use-cases")}
                className="text-suku-text-secondary hover:text-suku-red transition-all duration-300 font-medium text-lg tracking-wide hover:scale-105"
              >
                Use Cases
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-suku-text-secondary hover:text-suku-red transition-all duration-300 font-medium text-lg tracking-wide hover:scale-105"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Premium CTA Button */}
          <div className="hidden md:block">
            <Button 
              onClick={() => scrollToSection("penora")}
              className="bg-suku-red hover:bg-suku-red/90 text-white px-8 py-3 rounded-2xl font-medium text-lg transition-all duration-300 premium-glow-hover"
            >
              Try Penora
            </Button>
          </div>

          {/* Premium Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-suku-text-secondary hover:text-suku-red transition-colors duration-300"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Premium Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-4 pt-4 pb-6 space-y-2 bg-suku-surface/95 backdrop-blur-xl border-t border-suku-border">
              <button 
                onClick={() => scrollToSection("home")}
                className="block w-full text-left px-4 py-3 text-suku-text-secondary hover:text-suku-red hover:bg-suku-red/5 transition-all duration-300 font-medium rounded-xl"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-3 text-suku-text-secondary hover:text-suku-red hover:bg-suku-red/5 transition-all duration-300 font-medium rounded-xl"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("features")}
                className="block w-full text-left px-4 py-3 text-suku-text-secondary hover:text-suku-red hover:bg-suku-red/5 transition-all duration-300 font-medium rounded-xl"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("use-cases")}
                className="block w-full text-left px-4 py-3 text-suku-text-secondary hover:text-suku-red hover:bg-suku-red/5 transition-all duration-300 font-medium rounded-xl"
              >
                Use Cases
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-3 text-suku-text-secondary hover:text-suku-red hover:bg-suku-red/5 transition-all duration-300 font-medium rounded-xl"
              >
                Contact
              </button>
              <Button 
                onClick={() => scrollToSection("penora")}
                className="mt-6 w-full bg-suku-red text-white px-6 py-3 rounded-2xl font-medium hover:bg-suku-red/90 transition-all duration-300 premium-glow-hover"
              >
                Try Penora
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}