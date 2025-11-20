import React from 'react';
import { SummaryMetrics } from '../types';

export type KpiType = 'total' | 'flagged' | 'highRisk' | 'savings' | 'overdue' | null;

interface SummaryTilesProps {
  metrics: SummaryMetrics;
  activeKpi: KpiType;
  onKpiClick: (kpi: KpiType) => void;
}

interface TileProps {
  label: string;
  value: string | number;
  delta: string;
  kpiType: KpiType;
  isActive: boolean;
  onClick: () => void;
}

const Tile: React.FC<TileProps> = ({ label, value, delta, isActive, onClick }) => {
  const isPositive = delta.startsWith('+');
  const isNegative = delta.startsWith('-');

  const deltaColor = isPositive
    ? 'text-sirion-teal'
    : isNegative
    ? 'text-red-500'
    : 'text-gray-500';

  return (
    <button
      onClick={onClick}
      className={`flex flex-col gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer hover:bg-sirion-teal/5 hover:shadow-md ${
        isActive ? 'bg-sirion-teal/10 ring-2 ring-sirion-teal/30 shadow-lg' : ''
      }`}
    >
      <span className="text-xs text-gray-600 text-left">{label}</span>
      <strong className="text-3xl font-semibold text-sirion-dark text-left">
        {value}
      </strong>
      <span className={`text-xs font-semibold text-left ${deltaColor}`}>
        {delta} vs last month
      </span>
    </button>
  );
};

export const SummaryTiles: React.FC<SummaryTilesProps> = ({ metrics, activeKpi, onKpiClick }) => {
  return (
    <div className="bg-gradient-to-b from-white to-gray-50/50 rounded-3xl p-5 border border-gray-100/50 shadow-sm">
      <div className="grid grid-cols-5 gap-4 divide-x divide-gray-100">
        <Tile
          label="Total invoices this month"
          value={metrics.totalInvoices}
          delta={metrics.totalInvoicesDelta}
          kpiType="total"
          isActive={activeKpi === 'total'}
          onClick={() => onKpiClick(activeKpi === 'total' ? null : 'total')}
        />
        <Tile
          label="Flagged for review"
          value={metrics.flaggedForReview}
          delta={metrics.flaggedForReviewDelta}
          kpiType="flagged"
          isActive={activeKpi === 'flagged'}
          onClick={() => onKpiClick(activeKpi === 'flagged' ? null : 'flagged')}
        />
        <Tile
          label="High risk invoices"
          value={metrics.highRisk}
          delta={metrics.highRiskDelta}
          kpiType="highRisk"
          isActive={activeKpi === 'highRisk'}
          onClick={() => onKpiClick(activeKpi === 'highRisk' ? null : 'highRisk')}
        />
        <Tile
          label="Potential savings identified"
          value={metrics.potentialSavings}
          delta={metrics.potentialSavingsDelta}
          kpiType="savings"
          isActive={activeKpi === 'savings'}
          onClick={() => onKpiClick(activeKpi === 'savings' ? null : 'savings')}
        />
        <Tile
          label="Overdue for approval"
          value={metrics.overdue}
          delta={metrics.overdueDelta}
          kpiType="overdue"
          isActive={activeKpi === 'overdue'}
          onClick={() => onKpiClick(activeKpi === 'overdue' ? null : 'overdue')}
        />
      </div>
    </div>
  );
};

