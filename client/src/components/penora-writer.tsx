import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  PenTool, 
  Sparkles, 
  BookOpen, 
  Clock, 
  Download, 
  RefreshCw,
  ChevronRight,
  FileText,
  Eye,
  Settings
} from "lucide-react";

export default function PenoraWriter() {
  const [prompt, setPrompt] = useState("");
  const [generatedText, setGeneratedText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState("fantasy");
  const [selectedLength, setSelectedLength] = useState("short");
  const { toast } = useToast();

  const genres = [
    { id: "fantasy", name: "Fantasy", icon: "🧙‍♂️" },
    { id: "scifi", name: "Sci-Fi", icon: "🚀" },
    { id: "romance", name: "Romance", icon: "💕" },
    { id: "thriller", name: "Thriller", icon: "🔍" },
    { id: "horror", name: "Horror", icon: "👻" },
    { id: "drama", name: "Drama", icon: "🎭" }
  ];

  const lengths = [
    { id: "short", name: "Short Story", description: "500-1000 words" },
    { id: "chapter", name: "Chapter", description: "2000-3000 words" },
    { id: "novella", name: "Novella", description: "10,000+ words" }
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Enter a prompt",
        description: "Please enter a story prompt to get started with PenoraWriter.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI text generation
    setTimeout(() => {
      const sampleText = `Once upon a time, in a world where ${prompt.toLowerCase()}...

The ancient library stood silent in the moonlight, its weathered stone walls holding countless secrets. Elena approached the massive oak doors, her heart racing with anticipation. She had traveled across three kingdoms to find this place, guided only by cryptic references in her grandmother's journal.

As she pushed open the heavy doors, a gentle breeze carried the scent of old parchment and forgotten magic. The interior was vast, with towering shelves that seemed to stretch into infinity. Books of every size and color lined the walls, some glowing softly with an inner light.

"Welcome, seeker," a voice whispered from the shadows. Elena turned to see a figure emerging from between the stacks—an elderly man with kind eyes and robes that shimmered like starlight.

"I am the Keeper of Stories," he said with a warm smile. "What tale do you wish to discover today?"

Elena's hand moved instinctively to the pendant around her neck, the one her grandmother had given her before passing. "I'm looking for a story that was lost," she replied. "A story about my family."

The Keeper nodded knowingly. "Ah, the most precious stories are often the ones closest to our hearts. Come, let me show you where your story begins..."`;

      setGeneratedText(sampleText);
      setIsGenerating(false);
      toast({
        title: "Story Generated!",
        description: "PenoraWriter has created your story. You can continue writing or regenerate.",
      });
    }, 3000);
  };

  const handleContinue = () => {
    if (!generatedText) return;
    
    setIsGenerating(true);
    setTimeout(() => {
      const continuation = `\n\nAs they walked deeper into the library, Elena noticed that the books seemed to respond to their presence. Pages rustled without wind, and faint whispers echoed from the shelves. The Keeper led her to a section she hadn't noticed before—a circular alcove where a single book sat open on a marble pedestal.

"This is where your story lives," he said, gesturing to the glowing pages. "But remember, young seeker, every story has multiple paths. Choose wisely."

Elena approached the book and gasped. The pages showed moving images like a living memory—her grandmother as a young woman, standing in this very library, making a choice that would shape generations to come...`;

      setGeneratedText(prev => prev + continuation);
      setIsGenerating(false);
    }, 2500);
  };

  return (
    <section id="penora-writer" className="py-24 px-4 sm:px-6 lg:px-8 bg-suku-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-suku-red/10 text-suku-red border-suku-red/20 mb-6 px-4 py-2 text-sm font-medium">
            <PenTool className="w-4 h-4 mr-2" />
            Interactive Demo
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Try <span className="text-suku-red">PenoraWriter</span>
          </h2>
          <p className="text-xl text-suku-text-secondary max-w-3xl mx-auto leading-relaxed">
            Experience the magic of AI-powered storytelling. Enter a prompt and watch as PenoraWriter 
            creates engaging narratives tailored to your vision.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls Panel */}
          <div className="lg:col-span-1">
            <Card className="apple-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-suku-red" />
                  Story Settings
                </h3>

                {/* Genre Selection */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-suku-text-secondary mb-3 block">
                    Choose Genre
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {genres.map((genre) => (
                      <button
                        key={genre.id}
                        onClick={() => setSelectedGenre(genre.id)}
                        className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                          selectedGenre === genre.id
                            ? "bg-suku-red text-white border-suku-red"
                            : "bg-suku-surface-light text-suku-text-secondary border-suku-border hover:border-suku-red/50"
                        }`}
                      >
                        <span className="mr-2">{genre.icon}</span>
                        {genre.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Length Selection */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-suku-text-secondary mb-3 block">
                    Story Length
                  </label>
                  <div className="space-y-2">
                    {lengths.map((length) => (
                      <button
                        key={length.id}
                        onClick={() => setSelectedLength(length.id)}
                        className={`w-full p-3 rounded-lg border text-left transition-all duration-200 ${
                          selectedLength === length.id
                            ? "bg-suku-red text-white border-suku-red"
                            : "bg-suku-surface-light text-suku-text-secondary border-suku-border hover:border-suku-red/50"
                        }`}
                      >
                        <div className="font-medium">{length.name}</div>
                        <div className="text-xs opacity-70">{length.description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prompt Input */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-suku-text-secondary mb-3 block">
                    Story Prompt
                  </label>
                  <Textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter your story idea... (e.g., 'a young explorer discovers a hidden magical library')"
                    className="w-full h-32 bg-suku-surface-light border-suku-border text-white placeholder-suku-text-muted resize-none"
                  />
                </div>

                {/* Generate Button */}
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full bg-suku-red hover:bg-suku-red-hover text-white py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Story
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Writer Interface */}
          <div className="lg:col-span-2">
            <Card className="apple-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white flex items-center">
                    <BookOpen className="w-5 h-5 mr-2 text-suku-red" />
                    Your Story
                  </h3>
                  <div className="flex items-center space-x-2">
                    {generatedText && (
                      <>
                        <Button
                          onClick={handleContinue}
                          disabled={isGenerating}
                          variant="outline"
                          size="sm"
                          className="border-suku-border text-suku-text-secondary hover:bg-suku-red hover:text-white"
                        >
                          <ChevronRight className="w-4 h-4 mr-1" />
                          Continue
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-suku-border text-suku-text-secondary hover:bg-suku-red hover:text-white"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                <div className="min-h-[500px] bg-suku-black rounded-lg p-6 border border-suku-border">
                  {generatedText ? (
                    <div className="prose prose-invert max-w-none">
                      <div className="text-suku-text-primary leading-relaxed whitespace-pre-line text-base">
                        {generatedText}
                      </div>
                      {isGenerating && (
                        <div className="flex items-center mt-4 text-suku-text-muted">
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          PenoraWriter is continuing your story...
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <FileText className="w-16 h-16 text-suku-text-muted mb-4" />
                      <h4 className="text-lg font-medium text-suku-text-secondary mb-2">
                        Ready to Create
                      </h4>
                      <p className="text-suku-text-muted">
                        Enter a prompt and click "Generate Story" to begin your writing journey with PenoraWriter.
                      </p>
                    </div>
                  )}
                </div>

                {generatedText && (
                  <div className="mt-6 flex items-center justify-between text-sm text-suku-text-muted">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        Generated in 3.2s
                      </span>
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {generatedText.split(' ').length} words
                      </span>
                    </div>
                    <Badge variant="outline" className="border-suku-red/20 text-suku-red">
                      Demo Mode
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="apple-card max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Love what you see?
              </h3>
              <p className="text-suku-text-secondary mb-6">
                This is just a taste of PenoraWriter's capabilities. Get full access to unlimited 
                story generation, advanced editing tools, and professional formatting features.
              </p>
              <Button 
                className="bg-suku-red hover:bg-suku-red-hover text-white px-8 py-3 rounded-lg font-medium"
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              >
                Get Full Access to PenoraWriter
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}