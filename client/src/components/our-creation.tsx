import { Card, CardContent } from "@/components/ui/card";

export default function OurCreation() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-suku-gray">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-suku-black mb-8">
          Our <span className="text-suku-red">Creation</span>
        </h2>
        <p className="text-xl text-gray-600 mb-12 leading-relaxed">
          Introducing our flagship platform that's revolutionizing creative content production.
        </p>
        
        <Card className="bg-white rounded-2xl shadow-sm border-0">
          <CardContent className="p-8 lg:p-12">
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-suku-red mb-4">Penora</h3>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Penora is our revolutionary AI-powered creative platform that transforms your ideas into production-ready content. 
                Whether you're crafting the next blockbuster film, writing a bestselling novel, or creating viral marketing campaigns, 
                Penora provides the intelligent tools and creative assistance you need to bring your vision to life faster than ever before.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-suku-red mb-2">10x</div>
                <div className="text-gray-600">Faster Creation</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-suku-red mb-2">50+</div>
                <div className="text-gray-600">AI Tools</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-suku-red mb-2">99%</div>
                <div className="text-gray-600">User Satisfaction</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
