import { Button } from "@/components/ui/button";
import { ExternalLink, Image, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function ImageGeneFull() {
  const [, navigate] = useLocation();
  const IMAGEGENE_URL = "https://486fffeb-92e0-4cda-8ffe-619439b225e6-00-3q9rdr62mq90j.picard.replit.dev/";

  const openInNewTab = () => {
    window.open(IMAGEGENE_URL, '_blank');
  };

  const goBack = () => {
    navigate("/");
  };

  return (
    <div className="fixed inset-0 z-50 bg-suku-black">
      <div className="flex items-center justify-between p-4 border-b border-suku-border bg-suku-surface">
        <div className="flex items-center space-x-3">
          <Image className="w-5 h-5 text-suku-red" />
          <h3 className="text-lg font-semibold text-white">ImageGene</h3>
          <span className="text-sm text-suku-text-muted">AI Image Generator</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            onClick={openInNewTab}
            variant="outline"
            size="sm"
            className="border-suku-border text-suku-text-secondary hover:bg-suku-red hover:text-white"
          >
            <ExternalLink className="w-4 h-4 mr-1" />
            Open in New Tab
          </Button>
          <Button
            onClick={goBack}
            variant="outline"
            size="sm"
            className="border-suku-border text-suku-text-secondary hover:bg-suku-red hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Home
          </Button>
        </div>
      </div>
      <iframe
        src={IMAGEGENE_URL}
        className="w-full h-[calc(100vh-80px)] border-0"
        title="ImageGene AI Image Generator"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
      />
    </div>
  );
}