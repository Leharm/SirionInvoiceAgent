import React, { useState } from 'react';
import { Invoice, InvoiceLineItem } from '../data/types';
import { contracts } from '../data/contracts';

interface EmailPreviewModalProps {
  invoice: Invoice;
  lineItems: InvoiceLineItem[];
  onClose: () => void;
}

export const EmailPreviewModal: React.FC<EmailPreviewModalProps> = ({
  invoice,
  lineItems,
  onClose,
}) => {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const contract = contracts.find((c) => c.contractId === invoice.contractId);

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Calculate totals
  const totalBilledAmount = lineItems.reduce((sum, item) => sum + item.billedAmount, 0);
  const totalContractAmount = lineItems.reduce((sum, item) => sum + (item.quantity * item.contractUnitPrice), 0);
  const totalVariance = totalBilledAmount - totalContractAmount;

  const discrepantItems = lineItems.filter(item => {
    const variance = item.billedAmount - (item.quantity * item.contractUnitPrice);
    return variance > 0.01;
  });

  const handleSend = () => {
    setIsSending(true);
    
    // Simulate sending email
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      
      // Auto-close after showing success
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-sirion-teal/5 to-sirion-teal-soft/5">
          <div>
            <h2 className="text-xl font-semibold text-sirion-dark">Email Preview</h2>
            <p className="text-sm text-gray-600 mt-1">Review before sending to vendor</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <span className="text-xl text-gray-600">×</span>
          </button>
        </div>

        {/* Email Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-gray-50 rounded-2xl p-6 space-y-4 font-mono text-sm">
            {/* Email Headers */}
            <div className="space-y-2 pb-4 border-b border-gray-300">
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700 min-w-[60px]">To:</span>
                <span className="text-gray-900">vendor@{invoice.vendorName.toLowerCase().replace(/\s+/g, '')}.com</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700 min-w-[60px]">Subject:</span>
                <span className="text-gray-900 font-semibold">Invoice Discrepancy Alert: {invoice.invoiceId} - {invoice.vendorName}</span>
              </div>
            </div>

            {/* Email Body */}
            <div className="space-y-4 text-gray-800 whitespace-pre-wrap">
              <p>Dear Vendor Team,</p>
              
              <p>We have identified pricing discrepancies in the following invoice that require your immediate attention:</p>

              <div className="bg-white rounded-lg p-4 space-y-2 border border-gray-200">
                <p className="font-semibold text-sirion-dark border-b border-gray-200 pb-2">INVOICE DETAILS</p>
                <p>Invoice ID: {invoice.invoiceId}</p>
                <p>Vendor: {invoice.vendorName}</p>
                <p>Contract: {invoice.contractId}{contract ? ` - ${contract.contractName}` : ''}</p>
                <p>Invoice Date: {formatDate(invoice.invoiceDate)}</p>
                <p>Due Date: {formatDate(invoice.dueDate)}</p>
                <p>Total Amount Billed: {formatCurrency(invoice.totalAmount)}</p>
                <p>Risk Level: {invoice.riskLevel}</p>
                <p>Status: {invoice.status}</p>
              </div>

              <div className="bg-white rounded-lg p-4 space-y-2 border border-gray-200">
                <p className="font-semibold text-sirion-dark border-b border-gray-200 pb-2">FINANCIAL SUMMARY</p>
                <p>Total Billed Amount: {formatCurrency(totalBilledAmount)}</p>
                <p>Contract Amount: {formatCurrency(totalContractAmount)}</p>
                <p>Variance: {formatCurrency(totalVariance)}</p>
                <p className="text-red-600 font-semibold">Potential Savings: {formatCurrency(invoice.potentialSavings)}</p>
              </div>

              {discrepantItems.length > 0 && (
                <div className="bg-white rounded-lg p-4 space-y-3 border border-gray-200">
                  <p className="font-semibold text-sirion-dark border-b border-gray-200 pb-2">
                    DISCREPANCIES IDENTIFIED ({discrepantItems.length} line item{discrepantItems.length > 1 ? 's' : ''})
                  </p>
                  {discrepantItems.map((item, index) => {
                    const itemVariance = item.billedAmount - (item.quantity * item.contractUnitPrice);
                    return (
                      <div key={index} className="pl-4 border-l-2 border-red-300 space-y-1">
                        <p className="font-semibold">{index + 1}. {item.description}</p>
                        <p>Service Category: {item.serviceCategory}</p>
                        <p>Quantity: {item.quantity} {item.unitOfMeasure}</p>
                        <p>Period: {formatDate(item.billingPeriodStart)} to {formatDate(item.billingPeriodEnd)}</p>
                        <p>Contract Rate: {formatCurrency(item.contractUnitPrice)}/{item.unitOfMeasure}</p>
                        <p>Max Allowed Rate: {formatCurrency(item.maxAllowedUnitPrice)}/{item.unitOfMeasure}</p>
                        <p className="text-red-600">Billed Rate: {formatCurrency(item.billedUnitPrice)}/{item.unitOfMeasure}</p>
                        <p className="text-red-600 font-semibold">Issue: {item.discrepancyType}</p>
                        <p className="text-red-600">Price Variance: +{item.priceVariancePercent.toFixed(2)}%</p>
                        <p className="text-red-600 font-semibold">Overbilled Amount: {formatCurrency(itemVariance)}</p>
                        <p>Contract Reference: {item.relatedClauseRef}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="bg-white rounded-lg p-4 space-y-2 border border-gray-200">
                <p className="font-semibold text-sirion-dark border-b border-gray-200 pb-2">ACTION REQUIRED</p>
                <p>Please review the discrepancies detailed above and provide:</p>
                <p>1. Explanation for the pricing variance</p>
                <p>2. Corrected invoice or credit note for {formatCurrency(invoice.potentialSavings)}</p>
                <p>3. Confirmation of compliance with contract terms going forward</p>
                <p className="pt-2">We expect a response within 5 business days.</p>
              </div>

              <p>Best regards,</p>
              <p>Accounts Payable Team</p>
            </div>
          </div>
        </div>

        {/* Footer with Send Button */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSend}
              disabled={isSending || isSent}
              className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                isSent
                  ? 'bg-green-600 text-white'
                  : isSending
                  ? 'bg-sirion-teal/70 text-white cursor-wait'
                  : 'bg-sirion-teal hover:bg-sirion-teal/90 text-white shadow-md hover:shadow-lg'
              }`}
            >
              {isSent ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Email Sent!
                </>
              ) : isSending ? (
                <>
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Send Email
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-gray-500 text-center mt-3">
            Note: This is a preview. Email will be sent to the vendor's registered email address.
          </p>
        </div>
      </div>
    </div>
  );
};

