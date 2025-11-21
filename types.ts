
export interface FOIAData {
  requesterName: string;
  requesterAddress: string;
  requesterPhone: string;
  requesterEmail: string;
  agencyName: string;
  agencyAddress: string;
  documentDescription: string;
  isFeeWaiver: boolean;
  feeWaiverJustification: string;
  requestedFormat: 'Electronic PDF' | 'Hard Copy' | 'Digital Files (e.g., CSV, TXT)';
}
