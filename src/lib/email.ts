/**
 * Transactional email service.
 * Uses Resend or SendGrid for email delivery.
 *
 * TODO: Implement in Phase 3 (Submission Flow)
 */

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(_options: EmailOptions): Promise<void> {
  throw new Error("Email service not yet implemented. Coming in Phase 3.");
}

export async function sendSubmissionConfirmation(
  _authorEmail: string,
  _manuscriptTitle: string,
  _manuscriptId: string
): Promise<void> {
  throw new Error("Email service not yet implemented. Coming in Phase 3.");
}

export async function sendReviewInvitation(
  _reviewerEmail: string,
  _manuscriptTitle: string,
  _editorName: string
): Promise<void> {
  throw new Error("Email service not yet implemented. Coming in Phase 3.");
}
