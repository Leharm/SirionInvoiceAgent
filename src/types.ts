export interface SummaryMetrics {
  totalInvoices: number;
  totalInvoicesDelta: string;
  highRisk: number;
  highRiskDelta: string;
  potentialSavings: string;
  potentialSavingsDelta: string;
  overdue: number;
  overdueDelta: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface DashboardState {
  metrics: SummaryMetrics;
  companiesData: ChartDataPoint[];
  regionsData: ChartDataPoint[];
  filterApplied: string | null;
  viewMode?: 'invoices' | 'contracts' | 'sla' | 'disputes'; // indicates what type of data to show
  kpiLabels?: {
    total: string;
    highRisk: string;
    savings: string;
    overdue: string;
  };
  chartTitles?: {
    companies: string;
    regions: string;
  };
  disputesData?: {
    contracts: DisputeContract[];
    invoices?: any[]; // For when drilling down into a specific contract
  };
}

export interface DisputeContract {
  contractId: string;
  vendorName: string;
  disputedInvoicesCount: number;
  totalDisputedValue: number;
  totalPotentialSavings: number;
  dominantDiscrepancyType: string;
  lastDisputedInvoiceDate: string;
}

