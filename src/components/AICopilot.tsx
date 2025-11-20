import React, { useRef, useState } from 'react';
import { sendMessageToAgent } from '../services/relevanceAI';

interface AICopilotProps {
  onQuerySubmit: (query: string) => void;
  onAIResponse: (response: string) => void;
}

export const AICopilot: React.FC<AICopilotProps> = ({ onQuerySubmit, onAIResponse }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastResponse, setLastResponse] = useState<string>('');

  const defaultQueries = [
    'Show me invoices due this month',
    'Which vendor is overbilling the most this quarter',
    'Were SLAs breached for any contract last month',
  ];

  const handleQuickQuery = async (query: string) => {
    console.log('Quick query clicked:', query);
    setIsProcessing(true);
    
    try {
      // Immediately update dashboard with query
      onQuerySubmit(query);
      
      // Send to AI and wait for response
      console.log('Sending to Relevance AI...');
      const aiResponse = await sendMessageToAgent(query);
      
      console.log('AI Response received:', aiResponse);
      
      if (aiResponse.success) {
        // Store the response for display
        setLastResponse(aiResponse.message);
        // Update dashboard based on AI response
        onAIResponse(aiResponse.message);
      }
    } catch (error) {
      console.error('Error processing query:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 flex flex-col gap-5 h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-sirion-dark">
          Sirion Contract Copilot
        </h2>
        <span className="px-3 py-1 bg-sirion-teal/10 text-sirion-teal text-xs font-semibold rounded-full">
          AI
        </span>
      </div>

      {/* Default Query Options */}
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-wider text-gray-500">
          Quick Queries
        </label>
        <div className="flex flex-col gap-2">
          {defaultQueries.map((query, index) => (
            <button
              key={index}
              onClick={() => handleQuickQuery(query)}
              disabled={isProcessing}
              className="px-4 py-3 text-left text-sm border border-gray-200 bg-white rounded-xl hover:bg-sirion-teal/5 hover:border-sirion-teal/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed relative"
            >
              {query}
              {isProcessing && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2">
                  <svg className="animate-spin h-4 w-4 text-sirion-teal" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* AI Response Display */}
      {lastResponse && (
        <div className="bg-gradient-to-br from-sirion-teal/5 to-sirion-teal-soft/5 border border-sirion-teal/20 rounded-2xl p-4">
          <div className="text-xs uppercase tracking-wider text-sirion-teal font-semibold mb-2">
            AI Response
          </div>
          <div className="text-sm text-sirion-dark whitespace-pre-wrap leading-relaxed">
            {lastResponse}
          </div>
        </div>
      )}

      {/* Relevance AI Copilot Iframe */}
      <div className="flex-1 min-h-0">
        <iframe
          ref={iframeRef}
          src="https://app.relevanceai.com/agents/d7b62b/1a4817b9-19b0-4216-b234-216893b5e217/d7d821b9-5972-4bdb-9336-c6e96b9f6b0d/embed-chat?hide_tool_steps=false&hide_file_uploads=false&hide_conversation_list=false&bubble_style=agent&primary_color=%23685FFF&bubble_icon=pd%2Fchat&input_placeholder_text=Type+your+message...&hide_logo=false&hide_description=false"
          className="w-full h-full rounded-2xl border border-gray-200"
          title="Sirion Contract Copilot"
          allow="clipboard-read; clipboard-write"
        />
      </div>
    </div>
  );
};

