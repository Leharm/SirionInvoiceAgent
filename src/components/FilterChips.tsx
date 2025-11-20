import React from 'react';

export interface Filters {
  dateRange: string;
  status: string;
  riskLevel: string;
  vendor: string;
  region: string;
}

interface FilterChipsProps {
  filters: Filters;
  onFilterChange: (key: keyof Filters, value: string) => void;
  vendors: string[];
}

export const FilterChips: React.FC<FilterChipsProps> = ({
  filters,
  onFilterChange,
  vendors,
}) => {
  return (
    <div className="flex items-center justify-between px-5 py-4 bg-white/80 border border-gray-100 rounded-full flex-wrap gap-3">
      <div className="flex items-center gap-4 flex-wrap">
        {/* Invoice Date */}
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-gray-500">
            Invoice date
          </span>
          <select
            value={filters.dateRange}
            onChange={(e) => onFilterChange('dateRange', e.target.value)}
            className="px-4 py-1.5 bg-sirion-teal/8 rounded-full text-sm text-sirion-dark border-none outline-none cursor-pointer"
          >
            <option value="01 Oct – 31 Oct">01 Oct – 31 Oct</option>
            <option value="01 Sep – 30 Sep">01 Sep – 30 Sep</option>
            <option value="All dates">All dates</option>
          </select>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-gray-500">
            Status
          </span>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
            className="px-4 py-1.5 bg-sirion-teal/8 rounded-full text-sm text-sirion-dark border-none outline-none cursor-pointer"
          >
            <option value="All">All</option>
            <option value="Pending review">Pending review</option>
            <option value="Auto approved">Auto approved</option>
            <option value="Disputed">Disputed</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {/* Risk Level */}
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-gray-500">
            Risk level
          </span>
          <select
            value={filters.riskLevel}
            onChange={(e) => onFilterChange('riskLevel', e.target.value)}
            className="px-4 py-1.5 bg-sirion-teal/8 rounded-full text-sm text-sirion-dark border-none outline-none cursor-pointer"
          >
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {/* Vendor */}
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-gray-500">
            Vendor
          </span>
          <select
            value={filters.vendor}
            onChange={(e) => onFilterChange('vendor', e.target.value)}
            className="px-4 py-1.5 bg-sirion-teal/8 rounded-full text-sm text-sirion-dark border-none outline-none cursor-pointer"
          >
            <option value="All vendors">All vendors</option>
            {vendors.map((vendor) => (
              <option key={vendor} value={vendor}>
                {vendor}
              </option>
            ))}
          </select>
        </div>

        {/* Region */}
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-gray-500">
            Region
          </span>
          <select
            value={filters.region}
            onChange={(e) => onFilterChange('region', e.target.value)}
            className="px-4 py-1.5 bg-sirion-teal/8 rounded-full text-sm text-sirion-dark border-none outline-none cursor-pointer"
          >
            <option value="All regions">All regions</option>
            <option value="North America">North America</option>
            <option value="Europe">Europe</option>
            <option value="APAC">APAC</option>
            <option value="LATAM">LATAM</option>
          </select>
        </div>
      </div>

      <button className="px-4 py-2 text-sm text-sirion-dark bg-gray-50 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors">
        Advanced filters
      </button>
    </div>
  );
};

