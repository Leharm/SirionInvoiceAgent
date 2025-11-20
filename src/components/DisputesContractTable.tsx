import React from 'react';

interface DisputeContract {
  contractId: string;
  vendorName: string;
  disputedInvoicesCount: number;
  totalDisputedValue: number;
  totalPotentialSavings: number;
  dominantDiscrepancyType: string;
  lastDisputedInvoiceDate: string;
}

interface DisputesContractTableProps {
  contracts: DisputeContract[];
  onContractClick: (contract: DisputeContract) => void;
}

export const DisputesContractTable: React.FC<DisputesContractTableProps> = ({
  contracts,
  onContractClick,
}) => {
  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-sirion-dark">
          Contracts with Repeated Disputes
        </h3>
        <span className="text-sm text-gray-500">
          Showing {contracts.length} contract{contracts.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Contract ID
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Vendor Name
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Disputed Invoices
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Total Disputed Value
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Potential Savings
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Dominant Discrepancy
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Last Disputed
              </th>
            </tr>
          </thead>
          <tbody>
            {contracts.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-gray-500">
                  No contracts with repeated disputes found
                </td>
              </tr>
            ) : (
              contracts.map((contract) => (
                <tr
                  key={contract.contractId}
                  onClick={() => onContractClick(contract)}
                  className="border-b border-gray-100 hover:bg-sirion-teal/5 transition-colors cursor-pointer"
                >
                  <td className="py-3 px-4 text-sm font-medium text-sirion-teal">
                    {contract.contractId}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {contract.vendorName}
                  </td>
                  <td className="py-3 px-4 text-sm text-right">
                    <span className="inline-block px-3 py-1 bg-red-100 text-red-700 font-semibold rounded-full">
                      {contract.disputedInvoicesCount}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-medium text-sirion-dark">
                    {formatCurrency(contract.totalDisputedValue)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-medium text-red-600">
                    {formatCurrency(contract.totalPotentialSavings)}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {contract.dominantDiscrepancyType}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {formatDate(contract.lastDisputedInvoiceDate)}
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

