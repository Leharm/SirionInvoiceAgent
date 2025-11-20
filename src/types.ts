export interface SummaryMetrics {
  totalInvoices: number;
  totalInvoicesDelta: string;
  flaggedForReview: number;
  flaggedForReviewDelta: string;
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
}

