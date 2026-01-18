import type { User } from './mockUsers';
import type { Matter } from './matters';

export type MatchScore = {
  overall: number;
  darkMatterScore: number;
  lightMatterScore: number;
  ageCompatibility: number;
  locationCompatibility: number;
  intentionAlignment: number;
  breakdown: {
    sharedDarkCount: number;
    sharedLightCount: number;
    uniqueDarkCount: number;
    uniqueLightCount: number;
  };
};

export type CompatibilityInsight = {
  type: 'strength' | 'opportunity' | 'difference';
  message: string;
  icon: string;
};

/**
 * Enhanced matching algorithm that considers multiple factors:
 * - Shared Dark Matters (weighted higher for deeper connection)
 * - Shared Light Matters (for common interests)
 * - Age compatibility
 * - Location proximity
 * - Intention alignment (from "Why Are You Here")
 */
export function calculateEnhancedMatchScore(
  userData: {
    darkMatters: string[];
    lightMatters: string[];
    age: number;
    location: string;
    whyAreYouHere?: { rankings: string[] };
  },
  targetUser: User
): MatchScore {
  // 1. Calculate Dark Matter overlap (weighted 40%)
  const sharedDark = userData.darkMatters.filter(id => 
    targetUser.darkMatters.includes(id)
  );
  const darkMatterScore = userData.darkMatters.length > 0
    ? (sharedDark.length / userData.darkMatters.length) * 100
    : 0;

  // 2. Calculate Light Matter overlap (weighted 30%)
  const sharedLight = userData.lightMatters.filter(id =>
    targetUser.lightMatters.includes(id)
  );
  const lightMatterScore = userData.lightMatters.length > 0
    ? (sharedLight.length / userData.lightMatters.length) * 100
    : 0;

  // 3. Calculate age compatibility (weighted 15%)
  // Perfect match: same age ±3 years
  const ageDiff = Math.abs(userData.age - targetUser.age);
  const ageCompatibility = Math.max(0, 100 - (ageDiff * 5)); // -5 points per year difference

  // 4. Calculate location compatibility (weighted 10%)
  // Same city/state = 100%, same state = 50%, different = 0%
  const locationCompatibility = calculateLocationScore(userData.location, targetUser.location);

  // 5. Calculate intention alignment (weighted 5%)
  // Based on "Why Are You Here" rankings
  const intentionAlignment = calculateIntentionScore(
    userData.whyAreYouHere?.rankings || [],
    targetUser.whyAreYouHere?.rankings || []
  );

  // Calculate weighted overall score
  const overall = Math.round(
    darkMatterScore * 0.40 +
    lightMatterScore * 0.30 +
    ageCompatibility * 0.15 +
    locationCompatibility * 0.10 +
    intentionAlignment * 0.05
  );

  return {
    overall,
    darkMatterScore: Math.round(darkMatterScore),
    lightMatterScore: Math.round(lightMatterScore),
    ageCompatibility: Math.round(ageCompatibility),
    locationCompatibility: Math.round(locationCompatibility),
    intentionAlignment: Math.round(intentionAlignment),
    breakdown: {
      sharedDarkCount: sharedDark.length,
      sharedLightCount: sharedLight.length,
      uniqueDarkCount: userData.darkMatters.length - sharedDark.length,
      uniqueLightCount: userData.lightMatters.length - sharedLight.length,
    },
  };
}

function calculateLocationScore(userLocation: string, targetLocation: string): number {
  if (!userLocation || !targetLocation) return 0;
  
  const userParts = userLocation.split(',').map(s => s.trim());
  const targetParts = targetLocation.split(',').map(s => s.trim());
  
  // Same exact location
  if (userLocation.toLowerCase() === targetLocation.toLowerCase()) {
    return 100;
  }
  
  // Same state/region (assuming format: "City, State")
  if (userParts.length >= 2 && targetParts.length >= 2) {
    if (userParts[1].toLowerCase() === targetParts[1].toLowerCase()) {
      return 60;
    }
  }
  
  // Different location
  return 20; // Small baseline score for being on the platform
}

function calculateIntentionScore(userRankings: string[], targetRankings: string[]): number {
  if (userRankings.length === 0 || targetRankings.length === 0) return 50; // Neutral
  
  // Check if top priorities align
  const userTop = userRankings[0];
  const targetTop = targetRankings[0];
  
  if (userTop === targetTop) return 100; // Perfect alignment
  
  // Check if top priority is in top 2 of other user
  if (targetRankings.slice(0, 2).includes(userTop)) return 75;
  if (targetRankings.slice(0, 3).includes(userTop)) return 50;
  
  return 25; // Different priorities
}

/**
 * Generate compatibility insights based on match score
 */
export function generateCompatibilityInsights(
  score: MatchScore,
  sharedDarkLabels: string[],
  sharedLightLabels: string[]
): CompatibilityInsight[] {
  const insights: CompatibilityInsight[] = [];

  // Shared Dark Matters insight
  if (score.breakdown.sharedDarkCount >= 3) {
    insights.push({
      type: 'strength',
      message: `You share ${score.breakdown.sharedDarkCount} Dark Matters, creating a foundation for deep understanding and support.`,
      icon: '🌑',
    });
  } else if (score.breakdown.sharedDarkCount > 0) {
    insights.push({
      type: 'opportunity',
      message: `${score.breakdown.sharedDarkCount} shared Dark Matter${score.breakdown.sharedDarkCount > 1 ? 's' : ''} could be a starting point for meaningful conversations.`,
      icon: '🌑',
    });
  }

  // Shared Light Matters insight
  if (score.breakdown.sharedLightCount >= 3) {
    insights.push({
      type: 'strength',
      message: `${score.breakdown.sharedLightCount} shared Light Matters give you plenty of common interests to explore together.`,
      icon: '☀️',
    });
  } else if (score.breakdown.sharedLightCount > 0) {
    insights.push({
      type: 'opportunity',
      message: `You both enjoy ${sharedLightLabels.slice(0, 2).join(' and ')}, which could spark great conversations.`,
      icon: '☀️',
    });
  }

  // Age compatibility insight
  if (score.ageCompatibility >= 90) {
    insights.push({
      type: 'strength',
      message: 'You\'re at similar life stages, which can create natural alignment.',
      icon: '👥',
    });
  }

  // Location insight
  if (score.locationCompatibility >= 80) {
    insights.push({
      type: 'strength',
      message: 'Being in the same area opens opportunities for in-person connection.',
      icon: '📍',
    });
  } else if (score.locationCompatibility >= 50) {
    insights.push({
      type: 'opportunity',
      message: 'You\'re in the same region - could meet up sometime!',
      icon: '📍',
    });
  }

  // Overall compatibility insight
  if (score.overall >= 80) {
    insights.push({
      type: 'strength',
      message: 'This is an exceptional match! You have strong alignment across multiple dimensions.',
      icon: '✨',
    });
  } else if (score.overall >= 60) {
    insights.push({
      type: 'strength',
      message: 'This is a strong match with good potential for connection.',
      icon: '💫',
    });
  } else if (score.overall >= 40) {
    insights.push({
      type: 'opportunity',
      message: 'There\'s potential here - explore your shared experiences to build connection.',
      icon: '🌱',
    });
  }

  // Diversity insight
  if (score.breakdown.uniqueDarkCount + score.breakdown.uniqueLightCount >= 5) {
    insights.push({
      type: 'difference',
      message: 'Your different experiences can offer fresh perspectives and growth opportunities.',
      icon: '🎨',
    });
  }

  return insights;
}

/**
 * Calculate match strength tier
 */
export function getMatchTier(score: number): {
  tier: 'exceptional' | 'strong' | 'good' | 'potential' | 'light';
  label: string;
  color: string;
} {
  if (score >= 80) {
    return {
      tier: 'exceptional',
      label: 'Exceptional Match',
      color: '#8b5cf6', // purple
    };
  } else if (score >= 60) {
    return {
      tier: 'strong',
      label: 'Strong Match',
      color: '#3b82f6', // blue
    };
  } else if (score >= 40) {
    return {
      tier: 'good',
      label: 'Good Match',
      color: '#06b6d4', // cyan
    };
  } else if (score >= 20) {
    return {
      tier: 'potential',
      label: 'Potential Match',
      color: '#10b981', // green
    };
  } else {
    return {
      tier: 'light',
      label: 'Light Connection',
      color: '#6b7280', // gray
    };
  }
}
