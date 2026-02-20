import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Youtube } from 'lucide-react';
import YouTubePublisher from './YouTubePublisher';

interface VideoActionsProps {
  videoData: string;
  videoType: string;
}

export default function VideoActions({ videoData, videoType }: VideoActionsProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    try {
      // Create a blob from the video data
      const blob = new Blob([videoData], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = `veo-video-${videoType.replace(/\s+/g, '-')}-${Date.now()}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the URL
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <Button
        onClick={handleDownload}
        disabled={isDownloading}
        variant="outline"
        size="lg"
        className="flex-1"
      >
        {isDownloading ? (
          <>
            <div className="w-4 h-4 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin mr-2" />
            Downloading...
          </>
        ) : (
          <>
            <Download className="w-4 h-4 mr-2" />
            Download Video
          </>
        )}
      </Button>

      <YouTubePublisher videoData={videoData} videoType={videoType} />
    </div>
  );
}
