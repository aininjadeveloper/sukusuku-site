import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Target, Eye, Heart, Building2, MapPin, Phone } from "lucide-react";

export default function OurCreation() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-suku-black mb-8">
            About <span className="text-suku-red">SukuSuku.ai</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            SukuSuku.ai is an AI-powered creative production platform developed by <strong>Ai Masters World</strong>, 
            a Bangalore-based technology company. Built for storytellers, filmmakers, and authors, we make it possible 
            to bring ideas to life — through scripts, stories, music, voiceovers, visuals, and more.
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <Card className="bg-gradient-to-br from-red-50 to-white rounded-3xl border-0 shadow-sm">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-suku-red rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-suku-black mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To lead a global revolution where authors and filmmakers harness the power of AI to transform 
                pure imagination into books, films, and stories — breaking barriers of skill, time, and tools, 
                and redefining how the world creates from script to screen.
              </p>
            </CardContent>
          </Card>

          {/* Mission */}
          <Card className="bg-gradient-to-br from-gray-50 to-white rounded-3xl border-0 shadow-sm">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-suku-red rounded-xl flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-suku-black mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower filmmakers and authors with AI tools that bring ideas to life — from words to pages, 
                and from script to screen. We support creators of all kinds — from students and independent writers 
                to full-scale studios.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Company Info */}
        <Card className="bg-gradient-to-br from-gray-50 to-white rounded-3xl border-0 shadow-sm mb-16">
          <CardContent className="p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <Badge className="bg-red-50 text-suku-red border-red-100 mb-6">
                  <Building2 className="w-4 h-4 mr-2" />
                  Ai Masters World
                </Badge>
                <h3 className="text-3xl font-bold text-suku-black mb-6">
                  Revolutionizing Creative Production
                </h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Our platform empowers creators to produce high-quality content effortlessly and affordably. 
                  Whether you're writing a novel, building a film, or generating cinematic assets, SukuSuku.ai 
                  helps you move from idea to execution — quickly, beautifully, and without any technical barriers.
                </p>
                <Button 
                  onClick={() => scrollToSection("contact")}
                  className="bg-suku-red text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center group"
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-suku-red" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-suku-black">Headquarters</h4>
                    <p className="text-gray-600">Bengaluru, Karnataka, India</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-suku-red" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-suku-black">Contact</h4>
                    <p className="text-gray-600">+91 786 927 6001</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                    <Heart className="w-6 h-6 text-suku-red" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-suku-black">Philosophy</h4>
                    <p className="text-gray-600">From Script to Screen. With AI.</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Features */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-suku-black mb-8">Why Choose SukuSuku.ai?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-suku-red mb-2">No Tech Skills</div>
              <div className="text-gray-600">Just imagination required</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-suku-red mb-2">Commercial Safe</div>
              <div className="text-gray-600">Full ownership of your work</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-suku-red mb-2">Idea to Execution</div>
              <div className="text-gray-600">Complete creative pipeline</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}