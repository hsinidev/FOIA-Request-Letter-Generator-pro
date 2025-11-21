
import type { FOIAData } from '../types';

export const generateFOIALetter = (data: FOIAData): string => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const feeWaiverSection = data.isFeeWaiver ? `
Request for Fee Waiver:

I request a waiver of all fees for this request. Disclosure of the requested information to me is in the public interest because it is likely to contribute significantly to public understanding of the operations or activities of the government and is not primarily in my commercial interest.

My justification is as follows:
${data.feeWaiverJustification.trim()}
` : `
Willingness to Pay Fees:

I am willing to pay fees for this request up to a maximum of $25. If you estimate that the fees will exceed this limit, please inform me first.
`;

  return `
${data.requesterName}
${data.requesterAddress}
${data.requesterEmail}
${data.requesterPhone}

${currentDate}

${data.agencyName}
FOIA Request Office
${data.agencyAddress}

Re: Freedom of Information Act Request

Dear FOIA Officer:

This is a request under the Freedom of Information Act (5 U.S.C. § 552).

I request that a copy of the following documents be provided to me:

${data.documentDescription.trim()}

I request the records in the following format: ${data.requestedFormat}.

To help you process my request, I am available to discuss it with you by phone at ${data.requesterPhone} or by email at ${data.requesterEmail}.
${feeWaiverSection}
If my request is denied in whole or in part, I ask that you justify all deletions by reference to specific exemptions of the act. I also expect you to release all segregable portions of otherwise exempt material. I, of course, reserve the right to appeal your decision to withhold any information or to deny a fee waiver.

Thank you for your consideration of this request.

Sincerely,

${data.requesterName}
  `.trim();
};
