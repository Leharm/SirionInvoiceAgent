import React, { useState } from 'react';

interface AICopilotProps {
  onQuerySubmit: (query: string) => void;
  isProcessing: boolean;
}

export const AICopilot: React.FC<AICopilotProps> = ({ onQuerySubmit, isProcessing }) => {
  const [selectedQuery, setSelectedQuery] = useState<string | null>(null);
  const [customQuery, setCustomQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string>('');

  const defaultQueries = [
    'Show me invoices due this month',
    'Which vendor is overbilling the most this quarter',
    'Which contracts are causing repeated invoice disputes?',
  ];

  const handleQuickQuery = (query: string) => {
    if (isProcessing) return; // Prevent clicks during processing
    
    setSelectedQuery(query);
    onQuerySubmit(query);
    
    // Clear any toast when switching queries
    setToastMessage('');
  };

  const handleCustomQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (customQuery.trim()) {
      // Submit custom query
      onQuerySubmit(customQuery.trim());
      
      // Show minimal toast feedback
      setToastMessage('Analyzing your query...');
      setTimeout(() => setToastMessage(''), 3000);
      
      // Clear input
      setCustomQuery('');
      setSelectedQuery(null);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 flex flex-col gap-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-sirion-dark">
          Sirion Contract Copilot
        </h2>
        <span className="px-3 py-1 bg-sirion-teal/10 text-sirion-teal text-xs font-semibold rounded-full">
          AI
        </span>
      </div>

      {/* Quick Queries */}
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
          Quick Queries
        </label>
        <div className="flex flex-col gap-2">
          {defaultQueries.map((query, index) => (
            <button
              key={index}
              onClick={() => handleQuickQuery(query)}
              disabled={isProcessing}
              className={`px-4 py-3 text-left text-sm border rounded-xl transition-all ${
                selectedQuery === query
                  ? 'border-sirion-teal bg-sirion-teal/10 text-sirion-dark font-medium shadow-sm'
                  : 'border-gray-200 bg-white hover:bg-sirion-teal/5 hover:border-sirion-teal/30 text-gray-700'
              } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {query}
            </button>
          ))}
        </div>
      </div>

      {/* Processing Indicator */}
      {isProcessing && (
        <div className="flex items-center gap-3 px-4 py-3 bg-sirion-teal/5 border border-sirion-teal/20 rounded-xl animate-fade-in">
          <svg
            className="animate-spin h-4 w-4 text-sirion-teal"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span className="text-sm text-sirion-dark font-medium">
            Sirion is processing…
          </span>
        </div>
      )}

      {/* Toast Message */}
      {toastMessage && !isProcessing && (
        <div className="px-3 py-2 bg-sirion-teal/10 border border-sirion-teal/20 rounded-lg text-xs text-sirion-dark animate-fade-in">
          {toastMessage}
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Custom Query Input */}
      <form onSubmit={handleCustomQuerySubmit} className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
          Custom Query
        </label>
        <div className="flex items-center gap-2 p-2 border border-gray-200 rounded-xl bg-white hover:border-sirion-teal/30 transition-colors focus-within:border-sirion-teal focus-within:ring-2 focus-within:ring-sirion-teal/20">
          <input
            type="text"
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            placeholder="Ask about invoices or contracts…"
            className="flex-1 text-sm bg-transparent outline-none text-sirion-dark placeholder-gray-400"
          />
          <button
            type="submit"
            disabled={!customQuery.trim()}
            className="p-2 rounded-lg bg-sirion-teal text-white hover:bg-sirion-teal-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            title="Send query"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

