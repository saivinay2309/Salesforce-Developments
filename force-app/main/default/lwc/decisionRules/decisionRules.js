// All times are minutes after midnight in one facility's local day.
export function matchSlot(start) {
    const slots = [540, 630, 780, 900];
    const next = slots.find(time => time >= start);
    return next === undefined ? 'Waitlist • no later slot today' :
        'Next opening • ' + Math.floor(next / 60) + ':' + String(next % 60).padStart(2,'0');
}

export function caseQueue(hours) {
    if (hours >= 8) return 'Escalate • response due';
    if (hours >= 6) return 'At risk • ' + (8-hours) + 'h left';
    return 'On track • ' + (8-hours) + 'h left';
}

export function dealReview(discount) {
    if (discount > 20) return 'Director review';
    return discount > 10 ? 'Manager review' : 'Within rep authority';
}
export { decide } from './service.js';
export const scenarios = [
  [
    "Case routing",
    "Topic / priority",
    "Repair / high",
    "Billing / normal",
    "Direct urgent requests to the priority queue before checking the topic.",
    "Unknown topics fall back to general support. Connect to validated queues before assigning cases."
  ],
  [
    "Email intake",
    "Email subject",
    "Claim prize today",
    "Request a repair",
    "Flag phrases for human review before creating extra work for agents.",
    "A phrase match can be a false positive. The demo never deletes or blocks email."
  ],
  [
    "Caller lookup",
    "Name, phone or email",
    "+1 202-555-0101",
    "jo@example.com",
    "Identify ambiguous callers before associating a contact with a call.",
    "Searches three sample contacts locally. No CTI connection or identity verification."
  ],
  [
    "Credit approval routing",
    "Credit amount in units",
    "1250",
    "2000.01",
    "Choose a reviewer using different values on Custom Metadata records.",
    "Apex returns a queue key for Flow. The demo mirrors sample tiers locally and never submits an approval."
  ],
  [
    "First response SLA",
    "Elapsed minutes",
    "415",
    "481",
    "Warn agents two hours before an eight-hour response deadline.",
    "Elapsed time only. Business hours, pauses and holidays require entitlement configuration."
  ],
  [
    "Duplicate case review",
    "Contact ID | subject",
    "A17 | Invoice copy",
    "A18 | Invoice copy",
    "Compare a normalized contact and subject with an existing support case.",
    "A match is a review prompt. Check both histories and permissions before any merge."
  ],
  [
    "API response handling",
    "HTTP status",
    "429",
    "201",
    "Separate retry candidates from successful and non-retryable responses.",
    "No callouts are sent. Production retries need a limit, delay and protection against duplicate writes."
  ],
  [
    "Log redaction",
    "Synthetic event",
    "Timeout token=demo123",
    "Error test@example.com",
    "Mask sample identifiers before displaying an event to a support analyst.",
    "Only simple email and token patterns are covered. No log storage. Never paste real secrets."
  ],
  [
    "Case handoff draft",
    "Issue | next action",
    "a late shipment | check tracking",
    "a billing issue | review invoice",
    "Turn a short case note into a draft for the next agent.",
    "Deterministic template. No AI service or outbound messaging is connected."
  ],
  [
    "Knowledge search",
    "Search keywords",
    "password reset",
    "invoice payment",
    "Rank three sample articles by the number of matching words.",
    "Exact keyword ranking only. Confirm article visibility and relevance before sharing."
  ]
];
