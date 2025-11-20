import { DashboardState } from '../types';
import { defaultDashboardState, filteredDashboardState } from '../data';

/**
 * Parse AI response and extract dashboard updates
 * This parser looks for key patterns in the AI response to determine what data to show
 */
export function parseAIResponseForDashboard(response: string): DashboardState | null {
  const lowerResponse = response.toLowerCase();

  // Pattern matching for different query types
  
  // 1. Invoices due this month
  if (
    lowerResponse.includes('invoices due') ||
    lowerResponse.includes('due this month') ||
    lowerResponse.includes('due in')
  ) {
    return filteredDashboardState;
  }

  // 2. Vendor overbilling - could create specific state
  if (
    lowerResponse.includes('vendor') &&
    (lowerResponse.includes('overbilling') || lowerResponse.includes('overbill'))
  ) {
    // Create custom state focusing on vendor overbilling
    return {
      ...defaultDashboardState,
      metrics: {
        ...defaultDashboardState.metrics,
        highRisk: 18,
        potentialSavings: '$520K',
      },
      filterApplied: 'Vendor overbilling analysis',
    };
  }

  // 3. SLA breaches
  if (
    lowerResponse.includes('sla') &&
    (lowerResponse.includes('breach') || lowerResponse.includes('breached'))
  ) {
    return {
      ...defaultDashboardState,
      metrics: {
        ...defaultDashboardState.metrics,
        flaggedForReview: 34,
        highRisk: 15,
      },
      filterApplied: 'Contracts with SLA breaches',
    };
  }

  // 4. High risk invoices
  if (lowerResponse.includes('high risk')) {
    return {
      ...defaultDashboardState,
      metrics: {
        totalInvoices: 12,
        totalInvoicesDelta: '+2%',
        flaggedForReview: 12,
        flaggedForReviewDelta: '+2%',
        highRisk: 12,
        highRiskDelta: '+2%',
        potentialSavings: '$420K',
        potentialSavingsDelta: '+15%',
        overdue: 4,
        overdueDelta: '0%',
      },
      companiesData: [
        { name: 'Vertex Solutions', value: 4 },
        { name: 'Globex Corp', value: 3 },
        { name: 'Acme Inc.', value: 3 },
        { name: 'Others', value: 2 },
      ],
      regionsData: [
        { name: 'North America', value: 5 },
        { name: 'Europe', value: 4 },
        { name: 'APAC', value: 3 },
      ],
      filterApplied: 'High risk invoices only',
    };
  }

  // No specific pattern matched - return null to keep current state
  return null;
}

/**
 * Extract numerical insights from AI response
 * Useful for displaying AI-derived metrics
 */
export function extractInsightsFromResponse(response: string): {
  totalAmount?: string;
  invoiceCount?: number;
  vendor?: string;
} {
  const insights: any = {};

  // Extract dollar amounts
  const amountMatch = response.match(/\$[\d,]+[kKmM]?/);
  if (amountMatch) {
    insights.totalAmount = amountMatch[0];
  }

  // Extract invoice counts
  const countMatch = response.match(/(\d+)\s+invoice/i);
  if (countMatch) {
    insights.invoiceCount = parseInt(countMatch[1]);
  }

  // Extract vendor names (simplified)
  const vendorPatterns = ['Vertex', 'Acme', 'Globex', 'BlueArc', 'Northwind'];
  for (const vendor of vendorPatterns) {
    if (response.includes(vendor)) {
      insights.vendor = vendor;
      break;
    }
  }

  return insights;
}

