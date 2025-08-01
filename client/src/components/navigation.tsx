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
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white/90 backdrop-blur-md"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => scrollToSection("home")}
              className="text-2xl font-bold text-suku-red hover:opacity-80 transition-opacity duration-200"
            >
              SukuSuku.ai
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("features")}
                className="text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("use-cases")}
                className="text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Use Cases
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Contact
              </button>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              onClick={() => scrollToSection("penora")}
              className="bg-suku-red text-white px-6 py-2.5 rounded-full font-medium hover:bg-red-700 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Try Penora
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-suku-black hover:text-suku-red transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md border-t border-gray-100">
              <button 
                onClick={() => scrollToSection("home")}
                className="block w-full text-left px-3 py-2 text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-3 py-2 text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("features")}
                className="block w-full text-left px-3 py-2 text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("use-cases")}
                className="block w-full text-left px-3 py-2 text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Use Cases
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-3 py-2 text-suku-black hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Contact
              </button>
              <Button 
                onClick={() => scrollToSection("penora")}
                className="mx-3 mt-4 w-[calc(100%-1.5rem)] bg-suku-red text-white px-6 py-2.5 rounded-full font-medium hover:bg-red-700 transition-all duration-200"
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