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
        isScrolled ? "bg-suku-dark/95 backdrop-blur-xl border-b border-suku-border shadow-xl" : "bg-suku-dark/90 backdrop-blur-xl"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Clean Logo */}
          <div className="flex-shrink-0 flex items-center space-x-2">
            <div className="w-8 h-8 bg-suku-red rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <button 
              onClick={() => scrollToSection("home")}
              className="text-xl font-bold text-white hover:text-suku-red transition-colors duration-200"
            >
              SukuSuku.ai
            </button>
          </div>

          {/* Clean Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("features")}
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("use-cases")}
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Use Cases
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Clean CTA Button */}
          <div className="hidden md:block">
            <Button 
              onClick={() => scrollToSection("penora")}
              className="bg-suku-red hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-all duration-200"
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