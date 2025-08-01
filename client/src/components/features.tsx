import { Card, CardContent } from "@/components/ui/card";
import { PenTool, Music, Video, Image, FileText, Mic } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <PenTool className="w-8 h-8 text-suku-red" />,
      title: "Scriptwriting",
      description: "Generate complete screenplays, scenes, and dialogue for films with AI assistance that understands narrative structure.",
      details: "Complete film scripts and scene breakdowns"
    },
    {
      icon: <FileText className="w-8 h-8 text-suku-red" />,
      title: "Book Writing",
      description: "Create full novels, short stories, and children's books with personalized writing experiences tailored to your genre.",
      details: "Novels, short stories, and children's books"
    },
    {
      icon: <Image className="w-8 h-8 text-suku-red" />,
      title: "Poster Generator",
      description: "Design high-resolution posters and YouTube thumbnails with one click using commercial-safe AI models.",
      details: "High-res posters and YouTube thumbnails"
    },
    {
      icon: <Music className="w-8 h-8 text-suku-red" />,
      title: "AI Music Generator",
      description: "Generate background scores and cinematic music that perfectly matches your content's mood and style.",
      details: "Background scores and cinematic music"
    },
    {
      icon: <Mic className="w-8 h-8 text-suku-red" />,
      title: "Voiceover Generator",
      description: "Turn written content into natural-sounding voice narration with multiple voice options and languages.",
      details: "Natural-sounding voice narration"
    },
    {
      icon: <Video className="w-8 h-8 text-suku-red" />,
      title: "Video Generator (Beta)",
      description: "Create short visual scenes from simple prompts, bringing your stories to life with AI-generated visuals.",
      details: "Short visual scenes from prompts"
    }
  ];

  return (
    <section id="features" className="py-32 px-4 sm:px-6 lg:px-8 bg-suku-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-8">
            AI-Powered <span className="bg-gradient-to-r from-suku-red to-red-400 bg-clip-text text-transparent">Creative Suite</span>
          </h2>
          <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed font-light">
            Everything you need to bring your creative vision to life, powered by cutting-edge artificial intelligence. 
            All tools use commercial-safe, open-source AI models — so you retain full ownership of your work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group bg-suku-surface-light border border-suku-border rounded-3xl transition-all duration-500 hover:border-suku-red hover:shadow-2xl hover:shadow-red-500/20 transform hover:-translate-y-2"
            >
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-suku-red/20 to-red-600/20 border border-suku-red/30 rounded-2xl flex items-center justify-center mb-6 group-hover:from-suku-red/30 group-hover:to-red-600/30 group-hover:border-suku-red transition-all duration-300 group-hover:scale-110 shadow-lg shadow-red-500/10">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-suku-red transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {feature.description}
                </p>
                <div className="text-sm text-suku-red font-semibold">
                  {feature.details}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Flow */}
        <div className="mt-20 bg-gray-50 rounded-3xl p-8 lg:p-12">
          <h3 className="text-3xl font-bold text-suku-black text-center mb-12">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-suku-red text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h4 className="font-semibold text-suku-black mb-2">Start with an idea</h4>
              <p className="text-gray-600 text-sm">Type a prompt or choose a creative goal</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-suku-red text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h4 className="font-semibold text-suku-black mb-2">Pick your format</h4>
              <p className="text-gray-600 text-sm">Script, Book, Music, Poster, Video, or Voice</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-suku-red text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h4 className="font-semibold text-suku-black mb-2">Let AI generate</h4>
              <p className="text-gray-600 text-sm">Instantly see your content appear</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-suku-red text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h4 className="font-semibold text-suku-black mb-2">Download or continue</h4>
              <p className="text-gray-600 text-sm">Save your work, expand it, or share</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}