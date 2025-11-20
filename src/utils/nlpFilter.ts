import { DashboardState, DisputeContract } from '../types';
import { defaultDashboardState } from '../data';
import { realInvoices } from '../data/realInvoices';
import { vendors } from '../data/vendors';
import { getBreachedSLAsForMonth } from '../data/slaPerformance';
import { getDisputesForQuarter } from '../data/invoiceDecisions';
import { invoiceLineItems } from '../data/invoiceLineItems';

/**
 * Natural language filter processor
 * Dynamically transforms dashboard based on query intent
 */
export function processNaturalLanguageQuery(query: string): DashboardState {
  const lowerQuery = query.toLowerCase().trim();

  // Query 1: Show me invoices due this month (DUE_THIS_MONTH mode)
  if (lowerQuery.includes('invoices due this month') || lowerQuery.includes('due this month')) {
    const currentMonth = 9; // October 2025 (0-indexed)
    const currentYear = 2025;
    
    // Filter DUE_THIS_MONTH: invoices where DueDate falls in October 2025
    const dueThisMonth = realInvoices.filter((inv) => {
      const dueDate = new Date(inv.dueDate);
      return dueDate.getMonth() === currentMonth && dueDate.getFullYear() === currentYear;
    });

    // Compute KPIs on DUE_THIS_MONTH
    const totalCount = dueThisMonth.length;
    const highRiskCount = dueThisMonth.filter((inv) => inv.riskLevel === 'High').length;
    const totalSavings = dueThisMonth.reduce((sum, inv) => sum + inv.potentialSavings, 0);
    const overdueCount = dueThisMonth.filter((inv) => inv.overdueForApproval).length;

    // Group by vendor (top 5)
    const vendorCounts: Record<string, number> = {};
    dueThisMonth.forEach((inv) => {
      vendorCounts[inv.vendorName] = (vendorCounts[inv.vendorName] || 0) + 1;
    });

    const topVendors = Object.entries(vendorCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, value]) => ({ name, value }));

    // Group by region
    const regionCounts: Record<string, number> = {};
    dueThisMonth.forEach((inv) => {
      const vendor = vendors.find((v) => v.vendorId === inv.vendorId);
      if (vendor) {
        regionCounts[vendor.region] = (regionCounts[vendor.region] || 0) + 1;
      }
    });

    return {
      metrics: {
        totalInvoices: totalCount,
        totalInvoicesDelta: '-12%',
        highRisk: highRiskCount,
        highRiskDelta: '-1%',
        potentialSavings: `$${Math.round(totalSavings / 1000)}K`,
        potentialSavingsDelta: '-8%',
        overdue: overdueCount,
        overdueDelta: '-2%',
      },
      companiesData: topVendors,
      regionsData: Object.entries(regionCounts)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value),
      filterApplied: 'Due Date: October 2025 | Work Queue Mode',
      viewMode: 'invoices',
      kpiLabels: {
        total: 'Total invoices due this month',
        highRisk: 'High risk invoices',
        savings: 'Potential savings identified',
        overdue: 'Overdue for approval',
      },
    };
  }

  // Query 2: Which vendor is overbilling the most this quarter (OVERBILLING ANALYSIS MODE)
  if (lowerQuery.includes('vendor is overbilling') || lowerQuery.includes('overbilling the most')) {
    // Filter THIS_QUARTER: Oct-Dec 2025 (Q4)
    const quarterStart = new Date('2025-10-01');
    const quarterEnd = new Date('2025-12-31');
    
    const thisQuarter = realInvoices.filter((inv) => {
      const invDate = new Date(inv.invoiceDate);
      return invDate >= quarterStart && invDate <= quarterEnd;
    });

    // Calculate overbilling per vendor from THIS_QUARTER
    const vendorOverbilling: Record<
      string,
      { invoices: number; totalOverbilling: number; highRisk: number; mediumRisk: number }
    > = {};

    thisQuarter.forEach((inv) => {
      if (!vendorOverbilling[inv.vendorName]) {
        vendorOverbilling[inv.vendorName] = {
          invoices: 0,
          totalOverbilling: 0,
          highRisk: 0,
          mediumRisk: 0,
        };
      }
      vendorOverbilling[inv.vendorName].invoices += 1;
      vendorOverbilling[inv.vendorName].totalOverbilling += inv.potentialSavings;
      if (inv.riskLevel === 'High') {
        vendorOverbilling[inv.vendorName].highRisk += 1;
      }
      if (inv.riskLevel === 'Medium') {
        vendorOverbilling[inv.vendorName].mediumRisk += 1;
      }
    });

    // Sort by total overbilling
    const sortedVendors = Object.entries(vendorOverbilling).sort(
      (a, b) => b[1].totalOverbilling - a[1].totalOverbilling
    );

    const topVendor = sortedVendors[0];
    const topVendorName = topVendor[0];
    const topVendorData = topVendor[1];

    // Get discrepant invoices for the top vendor
    const topVendorInvoices = thisQuarter.filter(
      (inv) => inv.vendorName === topVendorName && inv.potentialSavings > 0
    );

    // Calculate overbilling-focused KPIs
    const totalOverbilling = thisQuarter.reduce((sum, inv) => sum + inv.potentialSavings, 0);
    const highRiskCount = thisQuarter.filter((inv) => inv.riskLevel === 'High').length;

    // Calculate avg overbilling percent for top vendor (mock approximation)
    const avgOverbillingPercent = topVendorData.totalOverbilling > 0 
      ? Math.round((topVendorData.totalOverbilling / (topVendorInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0) - topVendorData.totalOverbilling)) * 100)
      : 0;

    // Top 5 vendors by overbilling
    const top5Vendors = sortedVendors.slice(0, 5).map(([name, data]) => ({
      name,
      value: Math.round(data.totalOverbilling / 1000), // Show as $K
    }));

    // Overbilling by risk category
    const riskCategories = {
      High: 0,
      Medium: 0,
      Low: 0,
    };
    thisQuarter.forEach((inv) => {
      if (inv.potentialSavings > 0) {
        riskCategories[inv.riskLevel] += inv.potentialSavings;
      }
    });

    const riskCategoryData = Object.entries(riskCategories)
      .filter(([_, value]) => value > 0)
      .map(([name, value]) => ({ name, value: Math.round(value / 1000) }));

    return {
      metrics: {
        totalInvoices: Math.round(totalOverbilling / 1000), // Total potential overbilling in $K
        totalInvoicesDelta: '+18%',
        highRisk: highRiskCount,
        highRiskDelta: '+12%',
        potentialSavings: `${topVendorName} ($${Math.round(topVendorData.totalOverbilling / 1000)}K)`,
        potentialSavingsDelta: '+25%',
        overdue: avgOverbillingPercent,
        overdueDelta: '+15%',
      },
      companiesData: top5Vendors,
      regionsData: riskCategoryData,
      filterApplied: `Overbilling Analysis: Q4 2025 | Top vendor: ${topVendorName}`,
      viewMode: 'invoices',
      kpiLabels: {
        total: 'Total potential overbilling this quarter',
        highRisk: 'High risk invoices this quarter',
        savings: 'Top overbilling vendor',
        overdue: 'Avg overbilling % (top vendor)',
      },
      chartTitles: {
        companies: 'Top vendors by potential overbilling',
        regions: 'Overbilling by risk category',
      },
    };
  }

  // Query 3: Were SLAs breached for any contract last month (SLA BREACH MODE)
  if (lowerQuery.includes('slas breached') || lowerQuery.includes('sla breach')) {
    // Filter SLA_LAST_MONTH: September 2025 breaches
    const lastMonth = 8; // September (0-indexed)
    const lastYear = 2025;
    const slaLastMonth = getBreachedSLAsForMonth(lastYear, lastMonth);

    // Calculate SLA metrics
    const breachedRecordsCount = slaLastMonth.length;
    const breachedContractsSet = new Set(slaLastMonth.map((sla: any) => sla.contractId));
    const breachedContractsCount = breachedContractsSet.size;

    // Find highest credit contract
    const contractCredits: Record<string, number> = {};
    slaLastMonth.forEach((sla: any) => {
      contractCredits[sla.contractId] = (contractCredits[sla.contractId] || 0) + sla.calculatedCreditAmt;
    });
    const highestCreditEntry = Object.entries(contractCredits).sort((a, b) => b[1] - a[1])[0];
    const highestCreditContract = highestCreditEntry ? highestCreditEntry[0] : '';
    const highestCreditAmount = highestCreditEntry ? highestCreditEntry[1] : 0;

    // Count impacted invoices in current month (October) that have contracts from breached list
    const currentMonth = 9; // October (0-indexed)
    const impactedInvoices = realInvoices.filter((inv) => {
      const invDate = new Date(inv.invoiceDate);
      return (
        invDate.getMonth() === currentMonth &&
        invDate.getFullYear() === 2025 &&
        breachedContractsSet.has(inv.contractId)
      );
    });
    const impactedInvoicesCount = impactedInvoices.length;

    // Credits by contract (top 5)
    const top5ContractsByCredits = Object.entries(contractCredits)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([contractId, credits]) => ({
        name: contractId,
        value: Math.round(credits / 1000), // Show as $K
      }));

    // Breaches by SLA type
    const breachesByType: Record<string, number> = {};
    slaLastMonth.forEach((sla: any) => {
      const slaType = sla.slaId.includes('UPTIME') ? 'Uptime/Availability' : 
                       sla.slaId.includes('RESPTIME') ? 'Response Time' : 'Other';
      breachesByType[slaType] = (breachesByType[slaType] || 0) + 1;
    });

    const breachesByTypeData = Object.entries(breachesByType).map(([name, value]) => ({
      name,
      value,
    }));

    return {
      metrics: {
        totalInvoices: breachedRecordsCount,
        totalInvoicesDelta: '+45%',
        highRisk: breachedContractsCount,
        highRiskDelta: '+30%',
        potentialSavings: `${highestCreditContract} ($${Math.round(highestCreditAmount / 1000)}K)`,
        potentialSavingsDelta: '+40%',
        overdue: impactedInvoicesCount,
        overdueDelta: '+25%',
      },
      companiesData: top5ContractsByCredits,
      regionsData: breachesByTypeData,
      filterApplied: `SLA Breaches: September 2025 | ${breachedContractsCount} contracts affected`,
      viewMode: 'sla',
      kpiLabels: {
        total: 'Breached SLA records last month',
        highRisk: 'Breached contracts last month',
        savings: 'Highest credit contract',
        overdue: 'Invoices this month impacted',
      },
      chartTitles: {
        companies: 'Credits due by contract',
        regions: 'Breaches by SLA type',
      },
    };
  }

  // Query 4: Which contracts are causing repeated invoice disputes (DISPUTES MODE)
  if (
    lowerQuery.includes('repeated invoice disputes') ||
    lowerQuery.includes('repeated disputes') ||
    lowerQuery.includes('contracts are causing')
  ) {
    // Q4 2025: October - December
    const disputesQ4 = getDisputesForQuarter(2025, 4);

    // Join with invoices to get contract info
    const disputedInvoices = disputesQ4.map((decision) => {
      const invoice = realInvoices.find((inv) => inv.invoiceId === decision.invoiceId);
      return { decision, invoice };
    }).filter((item) => item.invoice !== undefined);

    // Group by contract and count disputes
    const contractDisputeMap = new Map<string, {
      contractId: string;
      vendorName: string;
      invoices: any[];
      potentialSavings: number;
      totalValue: number;
      discrepancyTypes: string[];
    }>();

    disputedInvoices.forEach(({ invoice }) => {
      if (!invoice) return;

      if (!contractDisputeMap.has(invoice.contractId)) {
        contractDisputeMap.set(invoice.contractId, {
          contractId: invoice.contractId,
          vendorName: invoice.vendorName,
          invoices: [],
          potentialSavings: 0,
          totalValue: 0,
          discrepancyTypes: [],
        });
      }

      const contractData = contractDisputeMap.get(invoice.contractId)!;
      contractData.invoices.push(invoice);
      contractData.potentialSavings += invoice.potentialSavings;
      contractData.totalValue += invoice.totalAmount;

      // Get discrepancy types from line items
      const lineItems = invoiceLineItems.filter((item) => item.invoiceId === invoice.invoiceId);
      lineItems.forEach((item) => {
        if (item.discrepancyType && item.discrepancyType !== 'None') {
          contractData.discrepancyTypes.push(item.discrepancyType);
        }
      });
    });

    // Filter to only contracts with 2+ disputes (repeated disputes)
    const repeatedDisputeContracts: DisputeContract[] = Array.from(contractDisputeMap.values())
      .filter((contract) => contract.invoices.length >= 2)
      .map((contract) => {
        // Find dominant discrepancy type
        const discrepancyCounts = new Map<string, number>();
        contract.discrepancyTypes.forEach((type) => {
          discrepancyCounts.set(type, (discrepancyCounts.get(type) || 0) + 1);
        });

        const sortedDiscrepancies = Array.from(discrepancyCounts.entries())
          .sort((a, b) => b[1] - a[1]);
        const dominantDiscrepancy = sortedDiscrepancies.length > 0 ? sortedDiscrepancies[0][0] : 'Rate variance';

        // Find last disputed invoice date
        const lastDate = contract.invoices
          .map((inv) => new Date(inv.invoiceDate))
          .sort((a, b) => b.getTime() - a.getTime())[0];

        return {
          contractId: contract.contractId,
          vendorName: contract.vendorName,
          disputedInvoicesCount: contract.invoices.length,
          totalDisputedValue: contract.totalValue,
          totalPotentialSavings: contract.potentialSavings,
          dominantDiscrepancyType: dominantDiscrepancy,
          lastDisputedInvoiceDate: lastDate.toISOString().split('T')[0],
        };
      })
      .sort((a, b) => {
        // Sort by dispute count first, then by potential savings
        if (b.disputedInvoicesCount !== a.disputedInvoicesCount) {
          return b.disputedInvoicesCount - a.disputedInvoicesCount;
        }
        return b.totalPotentialSavings - a.totalPotentialSavings;
      });

    // Calculate KPIs
    const totalContracts = repeatedDisputeContracts.length;
    const totalDisputedInvoices = repeatedDisputeContracts.reduce((sum, c) => sum + c.disputedInvoicesCount, 0);
    const totalSavingsAtStake = repeatedDisputeContracts.reduce((sum, c) => sum + c.totalPotentialSavings, 0);
    const topDisputedContract = repeatedDisputeContracts[0];

    // Chart 1: Disputes by contract (top 5)
    const disputesByContract = repeatedDisputeContracts
      .slice(0, 5)
      .map((contract) => ({
        name: contract.contractId,
        value: contract.disputedInvoicesCount,
      }));

    // Chart 2: Disputes by discrepancy type
    const discrepancyTypeCount = new Map<string, number>();
    repeatedDisputeContracts.forEach((contract) => {
      const type = contract.dominantDiscrepancyType;
      discrepancyTypeCount.set(type, (discrepancyTypeCount.get(type) || 0) + contract.disputedInvoicesCount);
    });

    const disputesByDiscrepancyType = Array.from(discrepancyTypeCount.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return {
      metrics: {
        totalInvoices: totalContracts, // Contracts with repeated disputes
        totalInvoicesDelta: '+20%',
        highRisk: totalDisputedInvoices, // Total disputed invoices this quarter
        highRiskDelta: '+15%',
        potentialSavings: `$${Math.round(totalSavingsAtStake / 1000)}K`, // Potential savings
        potentialSavingsDelta: '+18%',
        overdue: topDisputedContract ? topDisputedContract.disputedInvoicesCount : 0, // Top contract dispute count
        overdueDelta: topDisputedContract?.contractId || 'N/A',
      },
      companiesData: disputesByContract,
      regionsData: disputesByDiscrepancyType,
      filterApplied: `Repeated Invoice Disputes: Q4 2025 | ${totalContracts} contracts with 2+ disputes`,
      viewMode: 'disputes',
      kpiLabels: {
        total: 'Contracts with repeated disputes',
        highRisk: 'Total disputed invoices this quarter',
        savings: 'Potential savings at stake',
        overdue: 'Top disputed contract',
      },
      chartTitles: {
        companies: 'Disputes by contract',
        regions: 'Disputes by discrepancy type',
      },
      disputesData: {
        contracts: repeatedDisputeContracts,
      },
    };
  }

  // Default: return original state
  return defaultDashboardState;
}

/**
 * Placeholder for future AI integration
 * This function can be replaced with an actual LLM API call
 */
export async function processWithAI(query: string): Promise<DashboardState> {
  // TODO: Replace with actual AI endpoint
  // const response = await fetch('/api/query', { method: 'POST', body: JSON.stringify({ query }) });
  // return response.json();

  return processNaturalLanguageQuery(query);
}
