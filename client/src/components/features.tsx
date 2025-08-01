import { Card, CardContent } from "@/components/ui/card";

export default function Features() {
  const features = [
    {
      icon: "🎬",
      title: "Script Writing",
      description: "Generate compelling scripts, dialogue, and storylines with AI assistance that understands narrative structure and character development."
    },
    {
      icon: "🎵",
      title: "Music Generation",
      description: "Create original soundtracks, background music, and audio effects tailored to your content's mood and style."
    },
    {
      icon: "🎥",
      title: "Video Editing",
      description: "Streamline your editing workflow with intelligent cuts, transitions, and effects that adapt to your creative vision."
    },
    {
      icon: "🎨",
      title: "Visual Design",
      description: "Generate stunning visuals, graphics, and artistic elements that perfectly complement your creative projects."
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-suku-gray">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-suku-black mb-6">
            AI-Powered <span className="text-suku-red">Creative Suite</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to bring your creative vision to life, powered by cutting-edge artificial intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 border-0">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-red-50 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-2xl font-semibold text-suku-black mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
