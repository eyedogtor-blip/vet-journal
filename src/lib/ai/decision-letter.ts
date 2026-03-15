/**
 * AI Decision Letter Drafting - Synthesizes reviewer feedback into decision letters.
 * Powered by Anthropic Claude API.
 */

export interface DecisionLetterDraft {
  salutation: string;
  body: string;
  revisionPoints: { priority: "high" | "medium" | "low"; description: string }[];
  closing: string;
  fullDraft: string;
}

export async function draftDecisionLetter(
  _manuscriptId: string,
  _decision: "accept" | "minor_revisions" | "major_revisions" | "reject",
  _reviewerComments: { reviewerId: string; content: string }[]
): Promise<DecisionLetterDraft> {
  // TODO: Implement Claude API call for decision letter drafting
  // This will be implemented in Phase 8
  throw new Error("AI decision letter drafting not yet implemented. Coming in Phase 8.");
}
