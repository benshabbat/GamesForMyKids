'use client';
import { useEffect, useState } from 'react';
import { useColoringStore } from '../store/coloringStore';
import { fetchGeneratedColoringPages, type GeneratedColoringPage } from '@/lib/supabase/generatedColoringPages';
import type { GenerateColoringPageResponse } from '@/app/api/coloring/generate/route';

/**
 * The signed-in user's AI-generated coloring pages: loads their history,
 * generates a new page from `prompt`, and selects a page onto the canvas.
 */
export function useGeneratedColoringPages(userId: string | undefined) {
  const setCustomImage = useColoringStore((s) => s.setCustomImage);
  const selectedId = useColoringStore((s) => s.customImage?.id);

  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pages, setPages] = useState<GeneratedColoringPage[]>([]);

  useEffect(() => {
    if (!userId) return;
    fetchGeneratedColoringPages(userId).then(setPages).catch(() => {});
  }, [userId]);

  const canGenerate = !generating && prompt.trim().length > 0;

  const generate = async () => {
    if (!userId || !canGenerate) return;
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch('/api/coloring/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data: GenerateColoringPageResponse = await res.json();
      const page = data.page;
      if (!data.success || !page) {
        setError(data.error ?? 'משהו השתבש, נסו שוב');
        return;
      }
      setCustomImage(page);
      setPages((prev) => [
        { id: page.id, user_id: userId, prompt, image_url: page.src, width: page.width, height: page.height, created_at: new Date().toISOString() },
        ...prev,
      ]);
      setPrompt('');
    } catch {
      setError('בעיה בחיבור לשרת, נסו שוב');
    } finally {
      setGenerating(false);
    }
  };

  const selectPage = (page: GeneratedColoringPage) =>
    setCustomImage({ id: page.id, src: page.image_url, width: page.width, height: page.height });

  return { prompt, setPrompt, generating, canGenerate, error, pages, selectedId, generate, selectPage };
}
