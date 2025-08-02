import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function PenoraFull() {
  const [, navigate] = useLocation();
  const PENORA_WRITER_URL = "https://e1e07499-d292-4451-b55b-9647412a4052-00-3cl7v3i6gfvjy.spock.replit.dev/";

  const openInNewTab = () => {
    window.open(PENORA_WRITER_URL, '_blank');
  };

  const goBack = () => {
    navigate("/");
  };

  return (
    <div className="fixed inset-0 z-50 bg-suku-black">
      <div className="flex items-center justify-between p-4 border-b border-suku-border bg-suku-surface">
        <div className="flex items-center space-x-3">
          <BookOpen className="w-5 h-5 text-suku-red" />
          <h3 className="text-lg font-semibold text-white">Penora</h3>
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
        src={PENORA_WRITER_URL}
        className="w-full h-[calc(100vh-80px)] border-0"
        title="Penora App"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
    </div>
  );
}