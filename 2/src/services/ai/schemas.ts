/**
 * WEDDING EXPERIENCE STUDIO - AI SCHEMAS & PROVIDER ABSTRACTION
 * Structured outputs adhering to Section 22, 37, 39, 58 of Master Specification
 */

export interface MediaAnalysisAIOutput {
  identifiedEvent: string;
  peopleCount: number;
  detectedEmotion: 'Joy' | 'Romance' | 'Celebration' | 'Solemn' | 'Serene' | 'Intimate' | 'Ecstatic';
  lightingQuality: 'Natural' | 'Golden Hour' | 'Ambient' | 'Flash' | 'Low Light';
  compositionScore: number;
  emotionalScore: number;
  visualTags: string[];
  recommendationReason: string;
  suggestedTiers: 'Recommended' | 'Usable' | 'Low Quality' | 'Duplicate' | 'Rejected';
}

export interface StoryAIOutput {
  title: string;
  conceptStatement: string;
  emotionalProgression: string;
  chapters: {
    title: string;
    purpose: string;
    emotionalTone: string;
    suggestedScenes: {
      templateId: string;
      rationale: string;
      cameraMovement: string;
    }[];
  }[];
}

export interface QAAgentOutput {
  overallScore: number;
  readinessRecommendation: boolean;
  critiques: {
    category: 'assets' | 'performance' | 'visual' | 'mobile' | 'accessibility';
    severity: 'info' | 'warning' | 'critical';
    issue: string;
    recommendation: string;
  }[];
}

/**
 * AI Provider abstraction (Section 58)
 * Configurable model selector avoiding hardcoded single-model lock-in.
 */
export class AIProvider {
  private modelName: string;

  constructor(modelName: string = 'gemini-2.5-flash') {
    this.modelName = modelName;
  }

  public getModelName(): string {
    return this.modelName;
  }

  public setModelName(name: string): void {
    this.modelName = name;
  }

  /**
   * Generates story narrative based on project metadata and detected event clusters
   */
  public generateFallbackStory(projectName: string, coupleNames?: { partner1: string; partner2: string }): StoryAIOutput {
    const p1 = coupleNames?.partner1 || 'Two Hearts';
    const p2 = coupleNames?.partner2 || 'One Journey';

    return {
      title: `${p1} & ${p2}: A Cinematic Symphony`,
      conceptStatement: `An ethereal visual odyssey capturing the unscripted romance, laughter, and timeless bond of ${p1} and ${p2}.`,
      emotionalProgression: 'Anticipation -> Solemn Vows -> Radiant Celebration -> Eternal Intimacy',
      chapters: [
        {
          title: 'The Prelude & Anticipation',
          purpose: 'Showcase intimate quiet preparations, bridal details, anticipation and tender morning light.',
          emotionalTone: 'Tender & Anticipatory',
          suggestedScenes: [
            { templateId: 'CinematicHero', rationale: 'Establish atmospheric scale with slow zoom', cameraMovement: 'slowPush' },
            { templateId: 'PhotoStack', rationale: 'Unfold morning attire and heirloom jewelry with tactile ease', cameraMovement: 'floatingParallax' },
          ],
        },
        {
          title: 'The Sacred Vows',
          purpose: 'Center on the emotional altar exchange, tearful smiles, and rings placed with reverence.',
          emotionalTone: 'Profound & Sacred',
          suggestedScenes: [
            { templateId: 'CinematicPortrait', rationale: 'Hold gaze on vow expressions and tearful parents', cameraMovement: 'slowPush' },
            { templateId: 'PhotoToVideo', rationale: 'Transition from still solemn gaze into moving first-kiss applause', cameraMovement: 'slowPush' },
          ],
        },
        {
          title: 'The Grand Celebration',
          purpose: 'Bring energy with euphoric dancing, clinking champagne glasses, and joyous loved ones.',
          emotionalTone: 'Ecstatic & Jubilant',
          suggestedScenes: [
            { templateId: 'PhotoWall', rationale: 'Display energetic collage of dancing guests and laughter', cameraMovement: 'orbit' },
            { templateId: 'FloatingMemories', rationale: 'Swirling memory constellation of banquet moments', cameraMovement: 'pan' },
          ],
        },
        {
          title: 'Forever & Twilight',
          purpose: 'Conclude in cinematic dusk portraits, twilight sparklers, and final lingering embraces.',
          emotionalTone: 'Transcendent & Timeless',
          suggestedScenes: [
            { templateId: 'FinalMemory', rationale: 'Signature fading glow with personalized audio tribute', cameraMovement: 'droneRise' },
          ],
        },
      ],
    };
  }
}

export const defaultAIProvider = new AIProvider('gemini-2.5-flash');
