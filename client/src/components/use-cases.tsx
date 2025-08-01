import { Card, CardContent } from "@/components/ui/card";

export default function UseCases() {
  const useCases = [
    {
      icon: "🎬",
      title: "Filmmakers",
      description: "From concept to post-production, streamline your filmmaking process with AI-powered tools for every stage."
    },
    {
      icon: "✍️",
      title: "Authors",
      description: "Break through writer's block and enhance your storytelling with AI assistance for plot development and character creation."
    },
    {
      icon: "💻",
      title: "Digital Creators",
      description: "Produce engaging content faster with AI tools that understand your audience and optimize for maximum impact."
    },
    {
      icon: "🏢",
      title: "Businesses",
      description: "Create professional marketing content, presentations, and brand materials with enterprise-grade AI tools."
    },
    {
      icon: "📚",
      title: "Educators",
      description: "Develop engaging educational content and interactive learning materials that captivate and inspire students."
    },
    {
      icon: "📈",
      title: "Marketers",
      description: "Generate compelling campaigns, social media content, and advertising materials that drive results and engagement."
    }
  ];

  return (
    <section id="use-cases" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-suku-black mb-6">
            Who Can Use <span className="text-suku-red">SukuSuku.ai?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our platform empowers creators across industries to transform their ideas into reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <Card 
              key={index} 
              className="group bg-white border border-gray-100 rounded-2xl hover:border-red-100 hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors duration-300">
                  <span className="text-2xl">{useCase.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-suku-black mb-3">{useCase.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {useCase.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
