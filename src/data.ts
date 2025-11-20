import { DashboardState } from './types';
import { realInvoices } from './data/realInvoices';
import { vendors } from './data/vendors';

// Calculate default dashboard state from actual invoice data
const calculateDefaultState = (): DashboardState => {
  const allInvoices = realInvoices;

  // Calculate metrics
  const totalInvoices = allInvoices.length;
  const highRisk = allInvoices.filter((inv) => inv.riskLevel === 'High').length;
  const totalSavings = allInvoices.reduce((sum, inv) => sum + inv.potentialSavings, 0);
  const overdue = allInvoices.filter((inv) => inv.overdueForApproval).length;

  // Group by vendor
  const vendorCounts: Record<string, number> = {};
  allInvoices.forEach((inv) => {
    vendorCounts[inv.vendorName] = (vendorCounts[inv.vendorName] || 0) + 1;
  });

  // Sort vendors by invoice count and get top 5
  const sortedVendors = Object.entries(vendorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Group by region
  const regionCounts: Record<string, number> = {};
  allInvoices.forEach((inv) => {
    const vendor = vendors.find((v) => v.vendorId === inv.vendorId);
    if (vendor) {
      regionCounts[vendor.region] = (regionCounts[vendor.region] || 0) + 1;
    }
  });

  return {
    metrics: {
      totalInvoices,
      totalInvoicesDelta: '+8%',
      highRisk,
      highRiskDelta: '+5%',
      potentialSavings: `$${Math.round(totalSavings / 1000)}K`,
      potentialSavingsDelta: '+12%',
      overdue,
      overdueDelta: '0%',
    },
    companiesData: sortedVendors.map(([name, value]) => ({ name, value })),
    regionsData: Object.entries(regionCounts).map(([name, value]) => ({ name, value })),
    filterApplied: null,
  };
};

export const defaultDashboardState: DashboardState = calculateDefaultState();

// Filtered state is now calculated dynamically by nlpFilter.ts
// Keeping this for backward compatibility but it won't be used
export const filteredDashboardState: DashboardState = defaultDashboardState;

