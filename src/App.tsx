import { useState } from 'react';
import { AICopilot } from './components/AICopilot';
import { InvoiceDashboard } from './components/InvoiceDashboard';
import { IntroCard } from './components/IntroCard';
import { DashboardState } from './types';
import { defaultDashboardState } from './data';
import { processNaturalLanguageQuery } from './utils/nlpFilter';

function App() {
  const [dashboardState, setDashboardState] =
    useState<DashboardState>(defaultDashboardState);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleQuerySubmit = (query: string) => {
    // Start processing state
    setIsProcessing(true);

    // Simulate 2-second AI processing delay
    setTimeout(() => {
      // Process the natural language query and update dashboard state
      const newState = processNaturalLanguageQuery(query);
      setDashboardState(newState);
      
      // End processing state
      setIsProcessing(false);
    }, 2000);
  };

  const handleIntroDismiss = () => {
    // Optional: scroll to top or focus dashboard
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen p-8">
      {/* Intro Card - Shows on first visit */}
      <IntroCard onDismiss={handleIntroDismiss} />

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
            isProcessing={isProcessing}
          />
        </aside>

        {/* Right Column - Dashboard */}
        <main className="h-full overflow-hidden">
          <InvoiceDashboard 
            dashboardState={dashboardState} 
            isProcessing={isProcessing}
          />
        </main>
      </div>
    </div>
  );
}

export default App;

