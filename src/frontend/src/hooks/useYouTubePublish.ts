import { useState } from 'react';
import { useActor } from './useActor';

const API_KEY = 'keyAIzaSyAZ2P4EYtkIwIkTWxYb5Rsm9xa1gZb2GNA';

export function useYouTubePublish() {
  const { actor } = useActor();
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const publishToYouTube = async (videoId: string, videoTitle: string, description: string) => {
    if (!actor) {
      setError('Backend actor not initialized');
      return;
    }

    setIsPublishing(true);
    setError(null);
    setPublishSuccess(false);

    try {
      await actor.publishToYouTube(API_KEY, videoId, videoTitle, description);
      setPublishSuccess(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to publish to YouTube';
      setError(errorMessage);
      console.error('YouTube publish error:', err);
    } finally {
      setIsPublishing(false);
    }
  };

  return {
    publishToYouTube,
    isPublishing,
    publishSuccess,
    error,
  };
}
