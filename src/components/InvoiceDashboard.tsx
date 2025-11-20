import React, { useState, useMemo } from 'react';
import { SummaryTiles, KpiType } from './SummaryTiles';
import { FilterChips, Filters } from './FilterChips';
import { Charts } from './Charts';
import { InvoiceTable } from './InvoiceTable';
import { InvoiceDetailPanel } from './InvoiceDetailPanel';
import { DashboardState } from '../types';
import { realInvoices } from '../data/realInvoices';
import { Invoice } from '../data/types';
import { vendors } from '../data/vendors';
import { getLineItemsForInvoice } from '../data/invoiceLineItems';

interface InvoiceDashboardProps {
  dashboardState: DashboardState;
}

export const InvoiceDashboard: React.FC<InvoiceDashboardProps> = ({
  dashboardState,
}) => {
  const [activeKpi, setActiveKpi] = useState<KpiType>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [filters, setFilters] = useState<Filters>({
    dateRange: '01 Oct – 31 Oct',
    status: 'All',
    riskLevel: 'All',
    vendor: 'All vendors',
    region: 'All regions',
  });

  // Get unique vendor names from real data
  const vendorNames = useMemo(() => {
    return Array.from(new Set(vendors.map((v) => v.vendorName))).sort();
  }, []);

  // Filter invoices based on KPI selection and filter chips
  const filteredInvoices = useMemo(() => {
    let result = [...realInvoices];

    // Apply KPI filter
    if (activeKpi) {
      switch (activeKpi) {
        case 'total':
          // Show all invoices matching date filters (already applied below)
          break;
        case 'flagged':
          result = result.filter((inv) => inv.flaggedForReview);
          break;
        case 'highRisk':
          result = result.filter((inv) => inv.riskLevel === 'High');
          break;
        case 'savings':
          result = result.filter((inv) => inv.potentialSavings > 0);
          break;
        case 'overdue':
          result = result.filter((inv) => inv.overdueForApproval);
          break;
      }
    }

    // Apply chip filters
    if (filters.status !== 'All') {
      result = result.filter((inv) => inv.status === filters.status);
    }

    if (filters.riskLevel !== 'All') {
      result = result.filter((inv) => inv.riskLevel === filters.riskLevel);
    }

    if (filters.vendor !== 'All vendors') {
      result = result.filter((inv) => inv.vendorName === filters.vendor);
    }

    if (filters.region !== 'All regions') {
      // Map vendor to region
      result = result.filter((inv) => {
        const vendor = vendors.find((v) => v.vendorId === inv.vendorId);
        return vendor?.region === filters.region;
      });
    }

    // Date range filter (simplified)
    if (filters.dateRange === '01 Oct – 31 Oct') {
      result = result.filter((inv) => {
        const date = new Date(inv.invoiceDate);
        return date.getMonth() === 9; // October
      });
    }

    return result;
  }, [activeKpi, filters]);

  // Calculate chart data from filtered invoices
  const chartData = useMemo(() => {
    const vendorCounts: Record<string, number> = {};
    const regionCounts: Record<string, number> = {};

    filteredInvoices.forEach((inv) => {
      vendorCounts[inv.vendorName] = (vendorCounts[inv.vendorName] || 0) + 1;
      
      // Get region from vendor data
      const vendor = vendors.find((v) => v.vendorId === inv.vendorId);
      if (vendor) {
        regionCounts[vendor.region] = (regionCounts[vendor.region] || 0) + 1;
      }
    });

    return {
      companiesData: Object.entries(vendorCounts).map(([name, value]) => ({
        name,
        value,
      })),
      regionsData: Object.entries(regionCounts).map(([name, value]) => ({
        name,
        value,
      })),
    };
  }, [filteredInvoices]);

  // Calculate metrics from filtered data
  const calculatedMetrics = useMemo(() => {
    const totalInvoices = filteredInvoices.length;
    const flaggedForReview = filteredInvoices.filter((inv) => inv.flaggedForReview).length;
    const highRisk = filteredInvoices.filter((inv) => inv.riskLevel === 'High').length;
    const totalSavings = filteredInvoices.reduce((sum, inv) => sum + inv.potentialSavings, 0);
    const overdue = filteredInvoices.filter((inv) => inv.overdueForApproval).length;

    return {
      totalInvoices,
      totalInvoicesDelta: dashboardState.metrics.totalInvoicesDelta,
      flaggedForReview,
      flaggedForReviewDelta: dashboardState.metrics.flaggedForReviewDelta,
      highRisk,
      highRiskDelta: dashboardState.metrics.highRiskDelta,
      potentialSavings: `$${Math.round(totalSavings / 1000)}K`,
      potentialSavingsDelta: dashboardState.metrics.potentialSavingsDelta,
      overdue,
      overdueDelta: dashboardState.metrics.overdueDelta,
    };
  }, [filteredInvoices, dashboardState.metrics]);

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleInvoiceClick = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
  };

  const handleClosePanel = () => {
    setSelectedInvoice(null);
  };

  const selectedInvoiceLineItems = useMemo(() => {
    if (!selectedInvoice) return [];
    return getLineItemsForInvoice(selectedInvoice.invoiceId);
  }, [selectedInvoice]);

  return (
    <>
    <div className="bg-white rounded-3xl shadow-lg p-8 flex flex-col gap-6 h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
            Invoice Intelligence Workspace
          </p>
          <h1 className="text-2xl font-semibold text-sirion-dark">
            Invoice dashboard
          </h1>
        </div>
        <button className="px-5 py-2 text-sm border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
          Configure
        </button>
      </div>

      {/* Filter Applied Banner */}
      {dashboardState.filterApplied && (
        <div className="px-4 py-3 bg-sirion-teal/10 border border-sirion-teal/20 rounded-2xl">
          <p className="text-sm text-sirion-dark">
            <strong className="font-semibold">Filter applied:</strong>{' '}
            {dashboardState.filterApplied}
          </p>
        </div>
      )}

      {/* Summary Tiles */}
      <SummaryTiles
        metrics={calculatedMetrics}
        activeKpi={activeKpi}
        onKpiClick={setActiveKpi}
      />

      {/* Filter Chips */}
      <FilterChips
        filters={filters}
        onFilterChange={handleFilterChange}
        vendors={vendorNames}
      />

      {/* Charts */}
      <Charts
        companiesData={chartData.companiesData}
        regionsData={chartData.regionsData}
      />

      {/* Invoice Table */}
      <InvoiceTable invoices={filteredInvoices} onInvoiceClick={handleInvoiceClick} />
    </div>

    {/* Invoice Detail Panel */}
    <InvoiceDetailPanel
      invoice={selectedInvoice}
      lineItems={selectedInvoiceLineItems}
      onClose={handleClosePanel}
    />
    </>
  );
};

