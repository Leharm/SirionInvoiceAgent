import React, { useMemo } from 'react';
import { SLAPerformance } from '../data/types';
import { slaTerms } from '../data/slaTerms';
import { vendors } from '../data/vendors';
import { contracts } from '../data/contracts';

interface SLATableProps {
  slaPerformance: SLAPerformance[];
  sortByCredits?: boolean;
}

export const SLATable: React.FC<SLATableProps> = ({ slaPerformance, sortByCredits = false }) => {
  // Sort SLA records
  const sortedSLAs = useMemo(() => {
    if (sortByCredits) {
      return [...slaPerformance].sort((a, b) => b.calculatedCreditAmt - a.calculatedCreditAmt);
    }
    return slaPerformance;
  }, [slaPerformance, sortByCredits]);

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString()}`;
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-sirion-dark">
          Breached SLA Events
        </h3>
        <span className="text-sm text-gray-500">
          Showing {sortedSLAs.length} breach{sortedSLAs.length !== 1 ? 'es' : ''}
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
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                SLA ID
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Metric Name
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Target Value
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Actual Value
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Credit Amount
              </th>
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Clause Reference
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedSLAs.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-8 text-gray-500">
                  No breached SLAs match the current filters
                </td>
              </tr>
            ) : (
              sortedSLAs.map((sla, index) => {
                const slaTerm = slaTerms.find(
                  (t) => t.contractId === sla.contractId && t.slaId === sla.slaId
                );
                const contract = contracts.find((c) => c.contractId === sla.contractId);
                const vendor = contract
                  ? vendors.find((v) => v.vendorId === contract.vendorId)
                  : null;

                return (
                  <tr
                    key={`${sla.contractId}-${sla.slaId}-${index}`}
                    className="border-b border-gray-100 hover:bg-red-50/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm font-medium text-sirion-teal">
                      {sla.contractId}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-700">
                      {vendor?.vendorName || 'Unknown Vendor'}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-700">{sla.slaId}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">
                      {slaTerm?.metricName || 'Unknown Metric'}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-gray-700">
                      {slaTerm?.metricTarget || '—'} {slaTerm?.metricUnit || ''}
                    </td>
                    <td className="py-3 px-4 text-sm text-right">
                      <span className="text-red-600 font-medium">
                        {sla.actualMetricValue} {slaTerm?.metricUnit || ''}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-right">
                      <span className="text-red-700 font-bold">
                        {formatCurrency(sla.calculatedCreditAmt)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {slaTerm?.clauseReference || '—'}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

