/**
 * AI Reviewer Matching - Matches manuscripts to reviewers based on expertise.
 * Powered by Anthropic Claude API.
 */

export interface ReviewerMatch {
  reviewerId: string;
  matchScore: number;
  matchRationale: string;
  expertiseOverlap: string[];
  conflictCheck: { hasConflict: boolean; details?: string };
  currentLoad: number;
  availabilityStatus: string;
}

export async function matchReviewers(
  _manuscriptId: string,
  _manuscriptKeywords: string[],
  _manuscriptSpecialty: string
): Promise<ReviewerMatch[]> {
  // TODO: Implement Claude API call for reviewer matching
  // This will be implemented in Phase 5
  throw new Error("AI reviewer matching not yet implemented. Coming in Phase 5.");
}
