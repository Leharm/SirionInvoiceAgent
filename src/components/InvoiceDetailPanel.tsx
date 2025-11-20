import React from 'react';
import { Invoice, InvoiceLineItem } from '../data/types';
import { contracts } from '../data/contracts';
import { vendors } from '../data/vendors';

interface InvoiceDetailPanelProps {
  invoice: Invoice | null;
  lineItems: InvoiceLineItem[];
  onClose: () => void;
}

export const InvoiceDetailPanel: React.FC<InvoiceDetailPanelProps> = ({
  invoice,
  lineItems,
  onClose,
}) => {
  if (!invoice) return null;

  const contract = contracts.find((c) => c.contractId === invoice.contractId);
  const vendor = vendors.find((v) => v.vendorId === invoice.vendorId);

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High': return 'text-red-600 bg-red-100';
      case 'Medium': return 'text-yellow-700 bg-yellow-100';
      case 'Low': return 'text-green-700 bg-green-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  // Calculate totals
  const totalBilledAmount = lineItems.reduce((sum, item) => sum + item.billedAmount, 0);
  const totalContractAmount = lineItems.reduce((sum, item) => sum + (item.quantity * item.contractUnitPrice), 0);
  const totalVariance = totalBilledAmount - totalContractAmount;
  const totalPotentialSavings = lineItems.reduce((sum, item) => {
    const variance = item.billedAmount - (item.quantity * item.contractUnitPrice);
    return sum + (variance > 0 ? variance : 0);
  }, 0);

  return (
    <div className="fixed right-0 top-0 h-full w-[600px] bg-white shadow-2xl z-50 flex flex-col border-l border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-sirion-teal/5 to-sirion-teal-soft/5">
        <div>
          <h2 className="text-xl font-semibold text-sirion-dark">Invoice Details</h2>
          <p className="text-sm text-gray-600 mt-1">{invoice.invoiceId}</p>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          aria-label="Close panel"
        >
          <span className="text-xl text-gray-600">×</span>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Invoice Summary */}
        <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Vendor</p>
              <p className="font-semibold text-sirion-dark">{invoice.vendorName}</p>
              {vendor && (
                <p className="text-xs text-gray-600 mt-1">
                  {vendor.region} • {vendor.category}
                </p>
              )}
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(invoice.riskLevel)}`}>
              {invoice.riskLevel} Risk
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200">
            <div>
              <p className="text-xs text-gray-500">Contract</p>
              <p className="font-medium text-sirion-teal">{invoice.contractId}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Invoice Date</p>
              <p className="font-medium">{formatDate(invoice.invoiceDate)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Due Date</p>
              <p className="font-medium">{formatDate(invoice.dueDate)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <p className="font-medium">{invoice.status}</p>
            </div>
          </div>
        </div>

        {/* Discrepancy Alert */}
        {invoice.potentialSavings > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-r-xl p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div className="flex-1">
                <h3 className="font-semibold text-red-900 mb-1">Pricing Discrepancy Detected</h3>
                <p className="text-sm text-red-800 mb-2">{invoice.notes}</p>
                <div className="bg-white rounded-lg p-3 mt-2">
                  <p className="text-xs text-gray-600">Potential Savings</p>
                  <p className="text-2xl font-bold text-red-600">{formatCurrency(invoice.potentialSavings)}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Financial Summary */}
        <div className="bg-gradient-to-br from-sirion-teal/5 to-sirion-teal-soft/5 rounded-2xl p-4 space-y-3">
          <h3 className="font-semibold text-sirion-dark mb-3">Financial Summary</h3>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Billed Amount</span>
              <span className="font-semibold">{formatCurrency(totalBilledAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Contract Amount</span>
              <span className="font-semibold">{formatCurrency(totalContractAmount)}</span>
            </div>
            <div className="border-t border-sirion-teal/20 pt-2 flex justify-between">
              <span className="text-sm font-semibold text-gray-700">Variance</span>
              <span className={`font-bold ${totalVariance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                {totalVariance > 0 ? '+' : ''}{formatCurrency(totalVariance)}
              </span>
            </div>
            {totalPotentialSavings > 0 && (
              <div className="bg-red-100 rounded-lg p-2 flex justify-between">
                <span className="text-sm font-semibold text-red-900">Overbilling</span>
                <span className="font-bold text-red-900">{formatCurrency(totalPotentialSavings)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Line Item Details */}
        <div>
          <h3 className="font-semibold text-sirion-dark mb-3">Line Item Discrepancies</h3>
          <div className="space-y-3">
            {lineItems.length === 0 ? (
              <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl">
                <p>No line item details available</p>
              </div>
            ) : (
              lineItems.map((item, index) => {
                const itemVariance = item.billedAmount - (item.quantity * item.contractUnitPrice);
                const hasDiscrepancy = itemVariance > 0.01;

                return (
                  <div
                    key={index}
                    className={`rounded-xl p-4 border-2 ${
                      hasDiscrepancy
                        ? 'bg-red-50 border-red-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <p className="font-medium text-sirion-dark">{item.description}</p>
                        <p className="text-xs text-gray-600 mt-1">{item.serviceCategory}</p>
                      </div>
                      {hasDiscrepancy && (
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(item.lineRiskLevel)}`}>
                          {item.lineRiskLevel}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-gray-500">Quantity</p>
                        <p className="font-medium">{item.quantity} {item.unitOfMeasure}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Period</p>
                        <p className="font-medium text-xs">
                          {formatDate(item.billingPeriodStart)} - {formatDate(item.billingPeriodEnd)}
                        </p>
                      </div>
                    </div>

                    {/* Pricing Comparison */}
                    <div className="mt-3 pt-3 border-t border-gray-300 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Contract Rate</span>
                        <span className="font-medium">{formatCurrency(item.contractUnitPrice)}/{item.unitOfMeasure}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Billed Rate</span>
                        <span className={`font-medium ${hasDiscrepancy ? 'text-red-600' : ''}`}>
                          {formatCurrency(item.billedUnitPrice)}/{item.unitOfMeasure}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Max Allowed Rate</span>
                        <span className="font-medium">{formatCurrency(item.maxAllowedUnitPrice)}/{item.unitOfMeasure}</span>
                      </div>

                      {hasDiscrepancy && (
                        <>
                          <div className="bg-red-100 rounded-lg p-2 mt-2">
                            <div className="flex justify-between">
                              <span className="text-xs font-semibold text-red-900">Variance</span>
                              <span className="text-sm font-bold text-red-900">
                                +{item.priceVariancePercent.toFixed(2)}%
                              </span>
                            </div>
                            <div className="flex justify-between mt-1">
                              <span className="text-xs font-semibold text-red-900">Overbilled</span>
                              <span className="text-sm font-bold text-red-900">
                                {formatCurrency(itemVariance)}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-red-700 mt-2">
                            <strong>Issue:</strong> {item.discrepancyType}
                          </p>
                          <p className="text-xs text-gray-600">
                            <strong>Ref:</strong> {item.relatedClauseRef}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Contract Reference */}
        {contract && (
          <div className="bg-gray-50 rounded-2xl p-4">
            <h3 className="font-semibold text-sirion-dark mb-2">Contract Reference</h3>
            <p className="text-sm text-gray-700 mb-2">{contract.contractName}</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <p className="text-gray-500">Type</p>
                <p className="font-medium">{contract.contractType}</p>
              </div>
              <div>
                <p className="text-gray-500">Total Value</p>
                <p className="font-medium">{formatCurrency(contract.totalContractValue)}</p>
              </div>
              <div>
                <p className="text-gray-500">Start Date</p>
                <p className="font-medium">{formatDate(contract.startDate)}</p>
              </div>
              <div>
                <p className="text-gray-500">End Date</p>
                <p className="font-medium">{formatDate(contract.endDate)}</p>
              </div>
            </div>
            <a
              href={contract.storageLocationURL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm text-sirion-teal hover:underline font-medium"
            >
              View Contract Document →
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

