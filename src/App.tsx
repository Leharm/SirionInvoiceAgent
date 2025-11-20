import { useState } from 'react';
import { AICopilot } from './components/AICopilot';
import { InvoiceDashboard } from './components/InvoiceDashboard';
import { DashboardState } from './types';
import { defaultDashboardState } from './data';
import { processNaturalLanguageQuery } from './utils/nlpFilter';
import { parseAIResponseForDashboard } from './utils/aiResponseParser';

function App() {
  const [dashboardState, setDashboardState] =
    useState<DashboardState>(defaultDashboardState);

  const handleQuerySubmit = (query: string) => {
    // Process the natural language query and update dashboard state
    const newState = processNaturalLanguageQuery(query);
    setDashboardState(newState);
  };

  const handleAIResponse = (response: string) => {
    console.log('AI Response received:', response);
    
    // Parse the AI response and update dashboard if applicable
    const newState = parseAIResponseForDashboard(response);
    if (newState) {
      console.log('Updating dashboard with AI response data:', newState);
      setDashboardState(newState);
    }
  };

  return (
    <div className="min-h-screen p-8">
      {/* Top Bar with Logo */}
      <header className="mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sirion-teal to-sirion-teal-soft"></div>
        <span className="text-xl font-semibold text-sirion-dark tracking-wide lowercase">
          sirion
        </span>
      </header>

      {/* Main Layout - Two Columns Only */}
      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-6 h-[calc(100vh-140px)]">
        {/* Left Column - AI Copilot */}
        <aside className="h-full overflow-hidden">
          <AICopilot 
            onQuerySubmit={handleQuerySubmit}
            onAIResponse={handleAIResponse}
          />
        </aside>

        {/* Right Column - Dashboard */}
        <main className="h-full overflow-hidden">
          <InvoiceDashboard dashboardState={dashboardState} />
        </main>
      </div>
    </div>
  );
}

export default App;

