import { InvoiceDecision } from './types';

// Invoice decisions data - focusing on Q4 2025 (Oct-Dec) disputed invoices
export const invoiceDecisions: InvoiceDecision[] = [
  // Disputed invoices in Q4 2025
  { invoiceId: 'INV-98201', decisionDate: '2025-10-06', finalAction: 'Open dispute', reviewedBy: 'Sarah Chen', reviewNotes: 'Premium support rates exceed contracted maximum by 13%' },
  { invoiceId: 'INV-98202', decisionDate: '2025-09-20', finalAction: 'Open dispute', reviewedBy: 'Michael Torres', reviewNotes: 'Multiple line items show pricing variance above uplift cap' },
  { invoiceId: 'INV-98214', decisionDate: '2025-10-15', finalAction: 'Open dispute', reviewedBy: 'Sarah Chen', reviewNotes: 'Significant overbilling detected - $71.5K potential savings' },
  { invoiceId: 'INV-98220', decisionDate: '2025-10-05', finalAction: 'Open dispute', reviewedBy: 'James Rodriguez', reviewNotes: 'Consulting rates above contract terms' },
  { invoiceId: 'INV-98230', decisionDate: '2025-11-03', finalAction: 'Open dispute', reviewedBy: 'Emily Watson', reviewNotes: 'High variance on software licensing - $128K potential recovery' },
  
  // Additional disputes for repeated pattern analysis (C000023 has multiple)
  { invoiceId: 'INV-98216', decisionDate: '2025-10-29', finalAction: 'Open dispute', reviewedBy: 'Sarah Chen', reviewNotes: 'Vendor 23 repeated overbilling pattern - escalating' },
  
  // C000003 has multiple disputed invoices
  { invoiceId: 'INV-98239', decisionDate: '2025-10-28', finalAction: 'Open dispute', reviewedBy: 'Michael Torres', reviewNotes: 'Vendor 3 consulting rates consistently above contract' },
  
  // C000020 has multiple disputes
  { invoiceId: 'INV-98204', decisionDate: '2025-10-12', finalAction: 'Open dispute', reviewedBy: 'James Rodriguez', reviewNotes: 'Cloud infrastructure pricing discrepancy' },
  { invoiceId: 'INV-98218', decisionDate: '2025-11-23', finalAction: 'Open dispute', reviewedBy: 'Emily Watson', reviewNotes: 'Database services pricing under review' },
  
  // C000021 has multiple disputes
  { invoiceId: 'INV-98219', decisionDate: '2025-10-23', finalAction: 'Open dispute', reviewedBy: 'Sarah Chen', reviewNotes: 'High-value dispute - $133K variance' },
  
  // C000005 has disputes
  { invoiceId: 'INV-98211', decisionDate: '2025-10-04', finalAction: 'Open dispute', reviewedBy: 'Michael Torres', reviewNotes: 'Strategic consulting rates above SOW terms' },
  
  // Auto approved and other decisions for non-disputed invoices
  { invoiceId: 'INV-98200', decisionDate: '2025-10-03', finalAction: 'Manual review', reviewedBy: 'System', reviewNotes: 'Multiple line items flagged but within tolerance' },
  { invoiceId: 'INV-98203', decisionDate: '2025-10-27', finalAction: 'Manual review', reviewedBy: 'James Rodriguez', reviewNotes: 'Moderate variance - monitoring' },
  { invoiceId: 'INV-98205', decisionDate: '2025-09-17', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'Within acceptable variance threshold' },
  { invoiceId: 'INV-98206', decisionDate: '2025-10-30', finalAction: 'Manual review', reviewedBy: 'Emily Watson', reviewNotes: 'Pending vendor response' },
  { invoiceId: 'INV-98207', decisionDate: '2025-09-18', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'Approved with variance notation' },
  { invoiceId: 'INV-98208', decisionDate: '2025-10-07', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'No discrepancy detected' },
  { invoiceId: 'INV-98209', decisionDate: '2025-10-02', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'Within contract terms' },
  { invoiceId: 'INV-98210', decisionDate: '2025-08-24', finalAction: 'Escalate', reviewedBy: 'Sarah Chen', reviewNotes: 'Resolved after vendor credit issued' },
  { invoiceId: 'INV-98212', decisionDate: '2025-09-13', finalAction: 'Manual review', reviewedBy: 'Michael Torres', reviewNotes: 'Under review' },
  { invoiceId: 'INV-98213', decisionDate: '2025-09-05', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'Acceptable variance' },
  { invoiceId: 'INV-98215', decisionDate: '2025-09-19', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'Approved' },
  { invoiceId: 'INV-98217', decisionDate: '2025-09-19', finalAction: 'Escalate', reviewedBy: 'James Rodriguez', reviewNotes: 'Resolved favorably' },
  { invoiceId: 'INV-98221', decisionDate: '2025-08-10', finalAction: 'Manual review', reviewedBy: 'Emily Watson', reviewNotes: 'Pending review' },
  { invoiceId: 'INV-98222', decisionDate: '2025-10-29', finalAction: 'Manual review', reviewedBy: 'Sarah Chen', reviewNotes: 'Monitoring' },
  { invoiceId: 'INV-98223', decisionDate: '2025-09-15', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'Approved' },
  { invoiceId: 'INV-98224', decisionDate: '2025-10-03', finalAction: 'Escalate', reviewedBy: 'Michael Torres', reviewNotes: 'Resolved with savings' },
  { invoiceId: 'INV-98225', decisionDate: '2025-10-01', finalAction: 'Manual review', reviewedBy: 'James Rodriguez', reviewNotes: 'High value - under review' },
  { invoiceId: 'INV-98226', decisionDate: '2025-08-21', finalAction: 'Escalate', reviewedBy: 'Emily Watson', reviewNotes: 'Resolved' },
  { invoiceId: 'INV-98227', decisionDate: '2025-10-16', finalAction: 'Escalate', reviewedBy: 'Sarah Chen', reviewNotes: 'Resolved with credit' },
  { invoiceId: 'INV-98228', decisionDate: '2025-10-03', finalAction: 'Manual review', reviewedBy: 'Michael Torres', reviewNotes: 'Under review' },
  { invoiceId: 'INV-98229', decisionDate: '2025-09-05', finalAction: 'Manual review', reviewedBy: 'James Rodriguez', reviewNotes: 'Pending response' },
  { invoiceId: 'INV-98231', decisionDate: '2025-09-03', finalAction: 'Escalate', reviewedBy: 'System', reviewNotes: 'Resolved - no discrepancy' },
  { invoiceId: 'INV-98232', decisionDate: '2025-10-09', finalAction: 'Manual review', reviewedBy: 'Emily Watson', reviewNotes: 'Under review' },
  { invoiceId: 'INV-98233', decisionDate: '2025-10-13', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'Approved' },
  { invoiceId: 'INV-98234', decisionDate: '2025-09-09', finalAction: 'Escalate', reviewedBy: 'Sarah Chen', reviewNotes: 'Resolved successfully' },
  { invoiceId: 'INV-98235', decisionDate: '2025-08-18', finalAction: 'Escalate', reviewedBy: 'Michael Torres', reviewNotes: 'Major recovery - $406K savings' },
  { invoiceId: 'INV-98236', decisionDate: '2025-10-22', finalAction: 'Escalate', reviewedBy: 'James Rodriguez', reviewNotes: 'Resolved with vendor credit' },
  { invoiceId: 'INV-98237', decisionDate: '2025-08-11', finalAction: 'Manual review', reviewedBy: 'Emily Watson', reviewNotes: 'Pending' },
  { invoiceId: 'INV-98238', decisionDate: '2025-09-13', finalAction: 'Auto approve', reviewedBy: 'System', reviewNotes: 'Approved' },
];

// Helper function to get disputes for a specific quarter
export const getDisputesForQuarter = (year: number, quarter: number): InvoiceDecision[] => {
  const quarterMonths: Record<number, number[]> = {
    1: [0, 1, 2],    // Q1: Jan, Feb, Mar
    2: [3, 4, 5],    // Q2: Apr, May, Jun
    3: [6, 7, 8],    // Q3: Jul, Aug, Sep
    4: [9, 10, 11],  // Q4: Oct, Nov, Dec
  };

  const months = quarterMonths[quarter];
  
  return invoiceDecisions.filter((decision) => {
    const decisionDate = new Date(decision.decisionDate);
    return (
      decision.finalAction === 'Open dispute' &&
      decisionDate.getFullYear() === year &&
      months.includes(decisionDate.getMonth())
    );
  });
};

// Helper function to find contracts with repeated disputes
export const getRepeatedDisputeContracts = (_disputes: InvoiceDecision[]): Map<string, number> => {
  const contractDisputeCounts = new Map<string, number>();
  
  // We'll need to join with invoices to get contractId
  // This will be done in the nlpFilter.ts file
  
  return contractDisputeCounts;
};

