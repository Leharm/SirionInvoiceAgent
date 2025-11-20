import { DashboardState } from './types';

export const defaultDashboardState: DashboardState = {
  metrics: {
    totalInvoices: 184,
    totalInvoicesDelta: '+8%',
    flaggedForReview: 27,
    flaggedForReviewDelta: '-3%',
    highRisk: 12,
    highRiskDelta: '+2%',
    potentialSavings: '$420K',
    potentialSavingsDelta: '+11%',
    overdue: 9,
    overdueDelta: '0%',
  },
  companiesData: [
    { name: 'Vertex Solutions', value: 42 },
    { name: 'Acme Inc.', value: 38 },
    { name: 'Globex Corp', value: 31 },
    { name: 'BlueArc Tech', value: 28 },
    { name: 'Others', value: 45 },
  ],
  regionsData: [
    { name: 'North America', value: 78 },
    { name: 'Europe', value: 56 },
    { name: 'APAC', value: 38 },
    { name: 'Others', value: 12 },
  ],
  filterApplied: null,
};

export const filteredDashboardState: DashboardState = {
  metrics: {
    totalInvoices: 96,
    totalInvoicesDelta: '+5%',
    flaggedForReview: 10,
    flaggedForReviewDelta: '-2%',
    highRisk: 5,
    highRiskDelta: '+1%',
    potentialSavings: '$180K',
    potentialSavingsDelta: '+7%',
    overdue: 4,
    overdueDelta: '0%',
  },
  companiesData: [
    { name: 'Vertex Solutions', value: 22 },
    { name: 'Acme Inc.', value: 18 },
    { name: 'Globex Corp', value: 16 },
    { name: 'BlueArc Tech', value: 14 },
    { name: 'Others', value: 26 },
  ],
  regionsData: [
    { name: 'North America', value: 42 },
    { name: 'Europe', value: 28 },
    { name: 'APAC', value: 20 },
    { name: 'Others', value: 6 },
  ],
  filterApplied: 'Invoices due this month',
};

