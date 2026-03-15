/**
 * AI Review Scaffolding - Generates targeted review questions for each manuscript.
 * Powered by Anthropic Claude API.
 */

export interface ReviewScaffold {
  sections: {
    name: string;
    questions: string[];
    focusAreas: string[];
  }[];
  generalFlags: string[];
  manuscriptSpecificNotes: string[];
}

export async function generateReviewScaffold(
  _manuscriptText: string,
  _manuscriptMetadata: { title: string; articleType: string; specialty: string }
): Promise<ReviewScaffold> {
  // TODO: Implement Claude API call for review scaffold generation
  // This will be implemented in Phase 6
  throw new Error("AI review scaffolding not yet implemented. Coming in Phase 6.");
}
