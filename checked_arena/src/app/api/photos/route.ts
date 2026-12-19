import { NextResponse } from 'next/server';
import { photos as photosCatalog } from '@/lib/photos-data';
import { analyzePhoto, detectFaces } from '@/lib/ai-simulator';

export async function GET() {
  // Returns the full AI-analyzed photo collection
  const analyzed = photosCatalog.map((p) => {
    const analysis = analyzePhoto(p.id, p.category);
    const faces = detectFaces(p.id, analysis.detectedFaces);
    return {
      ...p,
      ...analysis,
      faces,
      tags: analysis.tags,
      capturedAt: p.capturedAt,
    };
  });

  return NextResponse.json({
    total: analyzed.length,
    avgAestheticScore: Math.round(analyzed.reduce((sum, p) => sum + p.aestheticScore, 0) / analyzed.length),
    photos: analyzed,
    pipeline: {
      models: ['aesthetic-scoring', 'composition', 'lighting', 'color-harmony', 'face-recognition', 'narrative-caption'],
      version: '1.2.0',
    },
  });
}
