import { useState } from 'react';
import { useActor } from './useActor';

const API_KEY = 'keyAIzaSyAZ2P4EYtkIwIkTWxYb5Rsm9xa1gZb2GNA';

export function useVideoGeneration() {
  const { actor } = useActor();
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateVideo = async (videoType: string) => {
    if (!actor) {
      setError('Backend actor not initialized');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedVideo(null);

    try {
      const result = await actor.generateVideo(API_KEY, videoType);
      setGeneratedVideo(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate video';
      setError(errorMessage);
      console.error('Video generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateVideo,
    isGenerating,
    generatedVideo,
    error,
  };
}
