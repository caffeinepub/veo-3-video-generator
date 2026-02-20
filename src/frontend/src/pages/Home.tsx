import { useState } from 'react';
import VideoTypeSelector from '../components/VideoTypeSelector';
import VideoPlayer from '../components/VideoPlayer';
import VideoActions from '../components/VideoActions';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { useVideoGeneration } from '../hooks/useVideoGeneration';

export default function Home() {
  const [selectedType, setSelectedType] = useState<string>('');
  const { generateVideo, isGenerating, generatedVideo, error } = useVideoGeneration();

  const handleGenerate = () => {
    if (selectedType) {
      generateVideo(selectedType);
    }
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center py-20 md:py-32"
        style={{ backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground">
              Create Stunning Videos with AI
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Generate professional music videos, talk shows, reality TV content, and more using the power of Veo 3 and Gemini AI
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Video Type Selection */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-foreground mb-6">Choose Your Video Type</h3>
            <VideoTypeSelector 
              selectedType={selectedType} 
              onChange={setSelectedType} 
            />
            
            <div className="mt-8 flex justify-center">
              <Button
                onClick={handleGenerate}
                disabled={!selectedType || isGenerating}
                size="lg"
                className="px-8 py-6 text-lg font-semibold"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Video
                  </>
                )}
              </Button>
            </div>

            {error && (
              <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-destructive text-sm">{error}</p>
              </div>
            )}
          </div>

          {/* Video Player & Actions */}
          {(generatedVideo || isGenerating) && (
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-lg space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Your Generated Video</h3>
              <VideoPlayer 
                videoData={generatedVideo} 
                isLoading={isGenerating} 
              />
              {generatedVideo && !isGenerating && (
                <VideoActions videoData={generatedVideo} videoType={selectedType} />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
