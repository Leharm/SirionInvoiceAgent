// Comprehensive TypeScript interfaces for all 7 data files

export interface Vendor {
  vendorId: string;
  vendorName: string;
  region: 'APAC' | 'North America' | 'Europe' | 'LATAM';
  category: 'Marketing Services' | 'Logistics' | 'SaaS' | 'IT Support' | 'Cloud Infrastructure';
  criticalityTier: 'Strategic' | 'Important' | 'Long tail';
}

export interface Contract {
  contractId: string;
  contractName: string;
  vendorId: string;
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  contractType: 'Services' | 'Infrastructure' | 'SaaS';
  totalContractValue: number;
  status: 'Active' | 'Expired' | 'Terminated';
  storageLocationURL: string;
}

export interface ContractPricingTerm {
  contractId: string;
  pricingTermId: string;
  serviceCategory: 'Support' | 'Storage' | 'Consulting' | 'Compute';
  unitOfMeasure: string; // 'vCPU-Hour', 'GB-Month', 'Hour', 'User-Month'
  baseUnitPrice: number;
  upliftCapPercent: number;
  discountType: 'Volume' | 'Term' | 'None';
  discountRule: string;
  currency: 'USD';
  clauseReference: string;
}

export interface Invoice {
  invoiceId: string;
  vendorId: string;
  vendorName: string;
  contractId: string;
  invoiceDate: string;
  dueDate: string;
  currency: 'USD';
  totalAmount: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  flaggedForReview: boolean;
  potentialSavings: number;
  status: 'Auto approved' | 'Pending review' | 'Disputed' | 'Resolved';
  overdueForApproval: boolean;
  notes: string;
}

export interface InvoiceLineItem {
  invoiceId: string;
  lineItemId: string;
  description: string;
  serviceCategory: string; // Made flexible to accommodate various categories
  billingPeriodStart: string;
  billingPeriodEnd: string;
  quantity: number;
  unitOfMeasure: string;
  billedUnitPrice: number;
  billedAmount: number;
  contractUnitPrice: number;
  maxAllowedUnitPrice: number;
  priceVariancePercent: number;
  lineRiskLevel: 'Low' | 'Medium' | 'High';
  discrepancyType: string; // Made flexible to accommodate various discrepancy types
  relatedClauseRef: string;
}

export interface SLATerm {
  contractId: string;
  slaId: string;
  metricName: string; // e.g., 'System Uptime', 'Response Time', 'Incident Response'
  metricTarget: number;
  metricUnit: '%' | 'hours' | 'days';
  measurementWindow: string; // e.g., 'Monthly', 'Quarterly'
  creditRule: string;
  clauseReference: string;
}

export interface SLAPerformance {
  contractId: string;
  slaId: string;
  periodStart: string;
  periodEnd: string;
  actualMetricValue: number;
  breached: boolean;
  calculatedCreditAmt: number;
}

export interface InvoiceDecision {
  invoiceId: string;
  decisionDate: string; // YYYY-MM-DD
  finalAction: 'Auto approve' | 'Open dispute' | 'Manual review' | 'Escalate';
  reviewedBy: string;
  reviewNotes: string;
}

// Joined/Enriched types for UI consumption
export interface EnrichedInvoice extends Invoice {
  vendor?: Vendor;
  contract?: Contract;
  lineItems?: InvoiceLineItem[];
  slaBreaches?: SLAPerformance[];
}

export interface VendorPerformance {
  vendor: Vendor;
  totalContracts: number;
  totalInvoices: number;
  avgRiskLevel: number; // 0-2 (Low=0, Medium=1, High=2)
  totalOverbilling: number;
  slaBreachCount: number;
  slaComplianceRate: number; // percentage
}

