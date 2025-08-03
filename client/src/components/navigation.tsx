import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/logo";
import { useLocation } from "wouter";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [, navigate] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
        isScrolled 
          ? "backdrop-blur-xl border-b border-suku-border shadow-lg" 
          : "backdrop-blur-xl"
      }`}
      style={{
        background: isScrolled 
          ? 'linear-gradient(135deg, #121212 0%, #1a1a1a 100%)'
          : 'linear-gradient(135deg, rgba(18, 18, 18, 0.95) 0%, rgba(26, 26, 26, 0.95) 100%)'
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("home")}
            className="flex-shrink-0 hover:opacity-80 transition-opacity duration-200"
          >
            <Logo size="sm" />
          </button>

          {/* Apple-style Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("features")}
                className="text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("use-cases")}
                className="text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Use Cases
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Apple-style Explore Dropdown */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="/api/login"
              className="text-white hover:text-suku-red transition-colors duration-200 font-medium"
            >
              Login
            </a>
            <div className="relative" ref={dropdownRef}>
              <Button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="bg-suku-red hover:bg-suku-red-hover text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
              >
                Explore
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </Button>
              
              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-suku-surface border border-suku-border rounded-lg shadow-lg overflow-hidden z-50">
                  <button
                    onClick={() => {
                      navigate("/penora");
                      setIsDropdownOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-suku-red hover:text-white transition-colors duration-200 font-medium"
                  >
                    Try Penora
                  </button>
                  <button
                    onClick={() => {
                      navigate("/imagegene");
                      setIsDropdownOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-suku-red hover:text-white transition-colors duration-200 font-medium"
                  >
                    Try ImageGene
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Apple-style Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-suku-red transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Apple-style Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-4 pt-4 pb-6 space-y-1 bg-suku-surface/95 backdrop-blur-xl border-t border-suku-border">
              <button 
                onClick={() => scrollToSection("home")}
                className="block w-full text-left px-3 py-3 text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-3 py-3 text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("features")}
                className="block w-full text-left px-3 py-3 text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("use-cases")}
                className="block w-full text-left px-3 py-3 text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Use Cases
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-3 py-3 text-white hover:text-suku-red transition-colors duration-200 font-medium"
              >
                Contact
              </button>
              <a
                href="/api/login"
                className="block w-full text-center px-3 py-3 text-white hover:text-suku-red transition-colors duration-200 font-medium border border-suku-border rounded-lg mt-4"
              >
                Login
              </a>
              <div className="mt-4 space-y-2">
                <Button 
                  onClick={() => {
                    navigate("/penora");
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-suku-red hover:bg-suku-red-hover text-white px-6 py-3 rounded-lg font-medium transition-all duration-200"
                >
                  Try Penora
                </Button>
                <Button 
                  onClick={() => {
                    navigate("/imagegene");
                    setIsMenuOpen(false);
                  }}
                  variant="outline"
                  className="w-full border-suku-border text-white hover:bg-suku-red hover:text-white hover:border-suku-red px-6 py-3 rounded-lg font-medium transition-all duration-200"
                >
                  Try ImageGene
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}