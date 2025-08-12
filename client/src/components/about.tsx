import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Target, Lightbulb, Award, ArrowRight } from "lucide-react";

export default function About() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const values = [
    {
      icon: <Lightbulb className="w-6 h-6 text-suku-red" />,
      title: "Innovation",
      description: "Pushing the boundaries of AI-powered creativity with cutting-edge technology and original thinking."
    },
    {
      icon: <Users className="w-6 h-6 text-suku-red" />,
      title: "Empowerment",
      description: "Democratizing content creation by making professional-grade tools accessible to everyone."
    },
    {
      icon: <Target className="w-6 h-6 text-suku-red" />,
      title: "Quality",
      description: "Delivering exceptional results that meet professional standards across all creative mediums."
    },
    {
      icon: <Award className="w-6 h-6 text-suku-red" />,
      title: "Ownership",
      description: "Ensuring creators retain full ownership and commercial rights to their AI-generated content."
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-suku-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            About <span className="text-suku-red">SukuSuku.ai</span>
          </h2>
          <p className="text-lg text-suku-text-secondary max-w-3xl mx-auto leading-relaxed">
            Born from the vision of AI Masters World in Bengaluru, SukuSuku.ai is revolutionizing the creative industry 
            by making professional content creation accessible to everyone through the power of artificial intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
            <p className="text-suku-text-secondary leading-relaxed mb-6">
              We believe that creativity should know no bounds. Our mission is to democratize content creation by providing 
              AI-powered tools that enable filmmakers, writers, and creators to transform their ideas into reality without 
              the traditional barriers of time, budget, or technical expertise.
            </p>
            <p className="text-suku-text-secondary leading-relaxed mb-8">
              With Penora, our flagship AI creative suite, we're building the future where imagination meets technology, 
              allowing creators to focus on what they do best: creating compelling stories and engaging content.
            </p>
            <Button 
              onClick={() => scrollToSection("features")}
              className="bg-suku-red hover:bg-suku-red-hover text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center group"
            >
              Explore Penora
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </div>

          <div className="space-y-6">
            <Card className="apple-card">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-white mb-3">🎬 For Filmmakers</h4>
                <p className="text-suku-text-secondary">
                  Generate scripts, create storyboards, produce voiceovers, and compose soundtracks all in one platform.
                </p>
              </CardContent>
            </Card>
            
            <Card className="apple-card">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-white mb-3">📚 For Authors</h4>
                <p className="text-suku-text-secondary">
                  Write complete books, design covers, and create promotional materials with AI assistance.
                </p>
              </CardContent>
            </Card>
            
            <Card className="apple-card">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-white mb-3">🎨 For Creators</h4>
                <p className="text-suku-text-secondary">
                  Transform ideas into visual content, generate music, and produce professional-quality assets.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-12 text-center">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="apple-card group text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-suku-red/10 border border-suku-red/20 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:bg-suku-red/20 transition-colors duration-300">
                    {value.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-3">{value.title}</h4>
                  <p className="text-suku-text-secondary text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center bg-suku-surface-light rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-white mb-4">AI Masters World</h3>
          <p className="text-suku-text-secondary mb-6 max-w-2xl mx-auto leading-relaxed">
            Based in the technology hub of Bengaluru, Karnataka, India, AI Masters World is dedicated to creating 
            innovative AI solutions that empower creativity and transform industries. sukusuku.ai represents our 
            commitment to making advanced AI technology accessible and practical for creative professionals worldwide.
          </p>
          <div className="flex justify-center items-center space-x-2 text-suku-text-muted">
            <span>📍 Bengaluru, Karnataka, India</span>
          </div>
        </div>
      </div>
    </section>
  );
}