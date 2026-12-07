// The six official verification labels used for government and allowance reporting.
// Do not add or rename labels without updating the Editorial Policy page.
export const VERIFICATION_STATUSES = [
  'Officially Approved',
  'Announced, Awaiting Implementation',
  'Implementation in Progress',
  'Payment Commenced',
  'Payment Completed',
  'Awaiting Official Confirmation',
] as const;

export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

export const VERIFICATION_NOTES: Record<VerificationStatus, string> = {
  'Officially Approved': 'An official circular or agreement confirms approval. Approval does not mean payment has started.',
  'Announced, Awaiting Implementation': 'Publicly announced, but implementation steps are still pending.',
  'Implementation in Progress': 'Implementation has begun but is not complete.',
  'Payment Commenced': 'Payment has started for at least some eligible staff.',
  'Payment Completed': 'Payment is confirmed complete for the stated group and period.',
  'Awaiting Official Confirmation': 'Reported, but no official source has been located. Treat as unconfirmed.',
};
