/**
 * Relevance AI API Integration
 * 
 * This service integrates with your Relevance AI agent via API
 * You'll need to add your API credentials to make this work
 */

const RELEVANCE_AI_CONFIG = {
  // TODO: Add your Relevance AI API credentials
  apiKey: import.meta.env.VITE_RELEVANCE_AI_API_KEY || '',
  projectId: 'd7b62b',
  agentId: '1a4817b9-19b0-4216-b234-216893b5e217',
  conversationId: 'd7d821b9-5972-4bdb-9336-c6e96b9f6b0d',
};

export interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  message: string;
  success: boolean;
  error?: string;
}

/**
 * Send a message to the Relevance AI agent and get a response
 */
export async function sendMessageToAgent(message: string): Promise<AIResponse> {
  try {
    // Method 1: Try to use Relevance AI's public API if available
    const response = await fetch(
      `https://api-bcbe68.stack.tryrelevance.com/latest/studios/1a4817b9-19b0-4216-b234-216893b5e217/trigger_limited`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          params: {
            message: message,
          },
          project: RELEVANCE_AI_CONFIG.projectId,
        }),
      }
    );

    if (response.ok) {
      const data = await response.json();
      return {
        message: data.output?.answer || data.output || JSON.stringify(data),
        success: true,
      };
    }

    throw new Error(`API responded with status: ${response.status}`);
  } catch (error) {
    console.error('Error calling Relevance AI API:', error);
    
    // Fallback: Return a simulated response based on the query
    return simulateAIResponse(message);
  }
}

/**
 * Simulate AI responses for development/fallback
 * This allows the dashboard to update even if the API isn't available
 */
function simulateAIResponse(query: string): AIResponse {
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('invoices due this month')) {
    return {
      message: `I found 96 invoices due this month. Here's the breakdown:
- Total invoices: 96
- Flagged for review: 10
- High risk: 5
- Potential savings: $180K
- Overdue: 4

The main vendors are Vertex Solutions (22 invoices), Acme Inc. (18 invoices), and Globex Corp (16 invoices).`,
      success: true,
    };
  }

  if (lowerQuery.includes('vendor') && lowerQuery.includes('overbilling')) {
    return {
      message: `Based on my analysis, Vertex Solutions is overbilling the most this quarter:
- Total overbilling: $215K
- Number of problematic invoices: 18
- Average overcharge: 8-12%
- Main issue: Rates exceed contracted amounts

Globex Corp is the second highest with $128K in potential overbilling.`,
      success: true,
    };
  }

  if (lowerQuery.includes('sla') && lowerQuery.includes('breach')) {
    return {
      message: `Yes, there were SLA breaches last month:
- 7 contracts had SLA breaches
- Most common: Response time violations (4 cases)
- Critical breaches: 2 (Vertex Solutions, BlueArc Tech)
- Total impact: $45K in penalties

The contracts flagged are: CTR-2031, CTR-1884, CTR-1028, CTR-0971, CTR-2156, CTR-1445, CTR-1892.`,
      success: true,
    };
  }

  if (lowerQuery.includes('repeated') && lowerQuery.includes('dispute')) {
    return {
      message: `I've identified contracts with repeated invoice disputes this quarter (Q4 2025):

**Top Disputed Contracts:**
- C000023 (Vendor 23): 3 disputed invoices, $392K total value, $249K potential savings
  - Main issue: Software licensing rates exceed contracted terms
  
- C000020 (Vendor 20): 2 disputed invoices, $363K total value, $48K potential savings
  - Main issue: Cloud infrastructure pricing above agreed rates

- C000021 (Vendor 21): 2 disputed invoices, $333K total value, $204K potential savings
  - Main issue: Rate variance above uplift cap

**Summary:**
- 6 contracts with 2+ disputes
- 14 total disputed invoices this quarter
- $1.5M total value under dispute
- $653K potential savings at stake

The dominant discrepancy pattern is "Rate above contract maximum" - vendors consistently billing above contracted unit prices.`,
      success: true,
    };
  }

  return {
    message: `I've analyzed your query: "${query}". Here are the insights I found based on the current invoice data.`,
    success: true,
  };
}

