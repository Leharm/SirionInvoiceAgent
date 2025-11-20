import React from 'react';
import { Invoice } from '../data/types';
import { contracts } from '../data/contracts';
import { vendors } from '../data/vendors';

interface ContractTableProps {
  invoices: Invoice[]; // We derive contracts from invoices
  onContractClick?: (contractId: string) => void;
}

interface ContractData {
  contractId: string;
  contractName: string;
  vendorName: string;
  region: string;
  invoiceCount: number;
  totalAmount: number;
  highRiskInvoices: number;
  disputedInvoices: number;
  potentialSavings: number;
}

export const ContractTable: React.FC<ContractTableProps> = ({ invoices, onContractClick }) => {
  // Group invoices by contract
  const contractMap = new Map<string, Invoice[]>();
  invoices.forEach((inv) => {
    if (!contractMap.has(inv.contractId)) {
      contractMap.set(inv.contractId, []);
    }
    contractMap.get(inv.contractId)!.push(inv);
  });

  // Build contract data
  const contractsData: ContractData[] = Array.from(contractMap.entries()).map(
    ([contractId, contractInvoices]) => {
      const contract = contracts.find((c) => c.contractId === contractId);
      const vendor = vendors.find((v) => v.vendorId === contractInvoices[0].vendorId);

      const totalAmount = contractInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
      const highRiskInvoices = contractInvoices.filter((inv) => inv.riskLevel === 'High').length;
      const disputedInvoices = contractInvoices.filter((inv) => inv.status === 'Disputed').length;
      const potentialSavings = contractInvoices.reduce(
        (sum, inv) => sum + inv.potentialSavings,
        0
      );

      return {
        contractId,
        contractName: contract?.contractName || 'Unknown Contract',
        vendorName: contractInvoices[0].vendorName,
        region: vendor?.region || 'Unknown',
        invoiceCount: contractInvoices.length,
        totalAmount,
        highRiskInvoices,
        disputedInvoices,
        potentialSavings,
      };
    }
  );

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString()}`;
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-sirion-dark">Contracts (filtered)</h3>
        <span className="text-sm text-gray-500">
          Showing {contractsData.length} contracts
        </span>
      </div>
      <div className="overflow-x-auto max-h-96">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Contract ID
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Contract Name
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Vendor
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Region
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Related Invoices
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Amount
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                High Risk
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Disputed
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Potential Savings
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {contractsData.length === 0 ? (
              <tr>
                <td colSpan={9} className="text-center py-8 text-gray-500">
                  No contracts match the current filters
                </td>
              </tr>
            ) : (
              contractsData.map((contract) => (
                <tr
                  key={contract.contractId}
                  onClick={() => onContractClick?.(contract.contractId)}
                  className="border-b border-gray-100 hover:bg-sirion-teal/5 transition-colors cursor-pointer"
                >
                  <td className="py-3 px-4 text-sm font-medium text-sirion-teal">
                    {contract.contractId}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700 max-w-xs truncate">
                    {contract.contractName}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{contract.vendorName}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{contract.region}</td>
                  <td className="py-3 px-4 text-sm text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full font-semibold text-gray-700">
                      {contract.invoiceCount}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-medium text-sirion-dark">
                    {formatCurrency(contract.totalAmount)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {contract.highRiskInvoices > 0 ? (
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-red-100 text-red-700 rounded-full font-semibold text-xs">
                        {contract.highRiskInvoices}
                      </span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {contract.disputedInvoices > 0 ? (
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-yellow-100 text-yellow-700 rounded-full font-semibold text-xs">
                        {contract.disputedInvoices}
                      </span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-semibold text-red-600">
                    {contract.potentialSavings > 0
                      ? formatCurrency(contract.potentialSavings)
                      : '—'}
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

