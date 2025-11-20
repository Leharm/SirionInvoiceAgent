import { DashboardState } from '../types';
import { defaultDashboardState, filteredDashboardState } from '../data';

/**
 * Natural language filter processor
 * Currently implements simple keyword matching
 * Structure allows for future integration with real AI/LLM
 */
export function processNaturalLanguageQuery(query: string): DashboardState {
  const lowerQuery = query.toLowerCase().trim();

  // Simple pattern matching - can be replaced with AI call later
  const dueThisMonthPatterns = [
    'due this month',
    'invoices due',
    'show me invoices due',
    'due in',
  ];

  const matchesDueThisMonth = dueThisMonthPatterns.some((pattern) =>
    lowerQuery.includes(pattern)
  );

  if (matchesDueThisMonth) {
    return filteredDashboardState;
  }

  // Default: return unfiltered state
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

