import React, { useState, useEffect } from 'react';

interface IntroCardProps {
  onDismiss: () => void;
}

export const IntroCard: React.FC<IntroCardProps> = ({ onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has seen the intro card before
    const hasSeenIntro = localStorage.getItem('sirion_intro_dismissed');
    if (!hasSeenIntro) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('sirion_intro_dismissed', 'true');
    onDismiss();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
      {/* Modal Card */}
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative p-8 pb-6 border-b border-gray-100">
          <button
            onClick={handleDismiss}
            className="absolute top-6 right-6 w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <span className="text-gray-600 text-xl">×</span>
          </button>
          <h2 className="text-2xl font-semibold text-sirion-dark pr-8">
            Welcome to Invoice Intelligence
          </h2>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* What this solves */}
          <div>
            <h3 className="text-lg font-semibold text-sirion-dark mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sirion-teal"></span>
              What this solves
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-sirion-teal mt-1">•</span>
                <span>Helps Accounts Payable and Procurement teams verify invoices against contract pricing, SLAs, and obligations before payment.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sirion-teal mt-1">•</span>
                <span>Flags overbilling and repeat dispute patterns early, so teams can act before deadlines.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sirion-teal mt-1">•</span>
                <span>Gives a single view of where money is leaking and which vendors or contracts need attention.</span>
              </li>
            </ul>
          </div>

          {/* What you can do now */}
          <div>
            <h3 className="text-lg font-semibold text-sirion-dark mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              What you can do now
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>Click a pre-defined query on the left. Sirion AI will generate the relevant dashboard view for you.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>Open any risky invoice to see line level discrepancies tied to contract clauses.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>Draft a one click email to the vendor or internal team with evidence and requested action.</span>
              </li>
            </ul>
          </div>

          {/* Current limitations */}
          <div>
            <h3 className="text-lg font-semibold text-sirion-dark mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              Current limitations
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>AI chat is currently not active in this MVP. It will be enabled in the full product to dynamically analyze all invoices, contracts, and SLA performance for breaches.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>Business owners can approve invoices directly in this workspace. If not approved, they can leave a comment so Finance and Legal know the reason and next step.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-8 pt-6 border-t border-gray-100 space-y-3">
          {/* Demo Video Link */}
          <a
            href="https://drive.google.com/file/d/1rzcV5iNfu9cq648OxWo87R4SuYJlMY96/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 border-2 border-blue-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Watch Demo Video
          </a>

          {/* Primary CTA */}
          <button
            onClick={handleDismiss}
            className="w-full py-3.5 bg-sirion-teal hover:bg-sirion-teal/90 text-white rounded-xl font-medium transition-colors shadow-md hover:shadow-lg"
          >
            Got it, take me to dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

