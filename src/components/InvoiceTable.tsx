import React, { useMemo } from 'react';
import { Invoice } from '../data/types';

interface InvoiceTableProps {
  invoices: Invoice[];
  onInvoiceClick: (invoice: Invoice) => void;
  sortByDueDate?: boolean;
  sortBySavings?: boolean;
}

export const InvoiceTable: React.FC<InvoiceTableProps> = ({ invoices, onInvoiceClick, sortByDueDate = false, sortBySavings = false }) => {
  // Sort invoices based on mode
  const sortedInvoices = useMemo(() => {
    if (sortBySavings) {
      // Sort by potential savings descending (for overbilling mode)
      return [...invoices].sort((a, b) => b.potentialSavings - a.potentialSavings);
    }
    if (sortByDueDate) {
      // Sort by due date ascending (for work queue mode)
      return [...invoices].sort((a, b) => {
        const dateA = new Date(a.dueDate).getTime();
        const dateB = new Date(b.dueDate).getTime();
        return dateA - dateB;
      });
    }
    return invoices;
  }, [invoices, sortByDueDate, sortBySavings]);

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString()}`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getRiskBadgeClass = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'bg-green-100 text-green-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'High':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Auto approved':
        return 'bg-sirion-teal/10 text-sirion-teal';
      case 'Pending review':
        return 'bg-yellow-100 text-yellow-700';
      case 'Disputed':
        return 'bg-red-100 text-red-700';
      case 'Resolved':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-sirion-dark">
          Invoices (filtered)
        </h3>
        <span className="text-sm text-gray-500">
          Showing {sortedInvoices.length} invoice{sortedInvoices.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Invoice ID
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Vendor Name
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Contract ID
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Total Amount
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Risk Level
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Potential Savings
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Due Date
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Approval Status
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedInvoices.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-8 text-gray-500">
                  No invoices match the current filters
                </td>
              </tr>
            ) : (
              sortedInvoices.map((invoice) => (
                <tr
                  key={invoice.invoiceId}
                  onClick={() => onInvoiceClick(invoice)}
                  className="border-b border-gray-100 hover:bg-sirion-teal/5 transition-colors cursor-pointer"
                >
                  <td className="py-3 px-4 text-sm font-medium text-sirion-dark">
                    {invoice.invoiceId}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {invoice.vendorName}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <a
                      href="#"
                      onClick={(e) => e.stopPropagation()}
                      className="text-sirion-teal hover:underline font-medium"
                    >
                      {invoice.contractId}
                    </a>
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-medium text-sirion-dark">
                    {formatCurrency(invoice.totalAmount)}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getRiskBadgeClass(
                        invoice.riskLevel
                      )}`}
                    >
                      {invoice.riskLevel}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-semibold text-red-600">
                    {invoice.potentialSavings > 0 ? formatCurrency(invoice.potentialSavings) : '—'}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {formatDate(invoice.dueDate)}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadgeClass(
                        invoice.status
                      )}`}
                    >
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

