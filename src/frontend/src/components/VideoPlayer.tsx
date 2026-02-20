import { Loader2 } from 'lucide-react';

interface VideoPlayerProps {
  videoData: string | null;
  isLoading: boolean;
}

export default function VideoPlayer({ videoData, isLoading }: VideoPlayerProps) {
  if (isLoading) {
    return (
      <div className="aspect-video bg-muted rounded-xl flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Generating your video with AI...</p>
        </div>
      </div>
    );
  }

  if (!videoData) {
    return null;
  }

  // For now, display the API response as text since the actual video generation
  // would return video data that needs to be processed
  return (
    <div className="space-y-4">
      <div className="aspect-video bg-muted rounded-xl flex items-center justify-center p-6">
        <div className="text-center space-y-2 max-w-2xl">
          <p className="text-sm text-muted-foreground">API Response:</p>
          <div className="bg-background/50 p-4 rounded-lg max-h-64 overflow-auto">
            <pre className="text-xs text-left whitespace-pre-wrap break-words">
              {videoData}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
