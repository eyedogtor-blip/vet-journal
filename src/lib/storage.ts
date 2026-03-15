/**
 * S3-compatible file storage operations.
 * Uses presigned URLs for manuscript uploads.
 *
 * TODO: Implement in Phase 3 (Submission Flow)
 */

export async function generateUploadUrl(
  _key: string,
  _contentType: string
): Promise<string> {
  throw new Error("File storage not yet implemented. Coming in Phase 3.");
}

export async function generateDownloadUrl(_key: string): Promise<string> {
  throw new Error("File storage not yet implemented. Coming in Phase 3.");
}

export async function deleteFile(_key: string): Promise<void> {
  throw new Error("File storage not yet implemented. Coming in Phase 3.");
}
