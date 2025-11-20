import React, { useState, useMemo, useEffect } from 'react';
import { SummaryTiles, KpiType } from './SummaryTiles';
import { FilterChips, Filters } from './FilterChips';
import { Charts } from './Charts';
import { InvoiceTable } from './InvoiceTable';
import { ContractTable } from './ContractTable';
import { SLATable } from './SLATable';
import { DisputesContractTable } from './DisputesContractTable';
import { InvoiceDetailPanel } from './InvoiceDetailPanel';
import { SkeletonKPITiles, SkeletonFilterBar, SkeletonCharts, SkeletonTable } from './SkeletonLoader';
import { DashboardState } from '../types';
import { realInvoices } from '../data/realInvoices';
import { Invoice } from '../data/types';
import { vendors } from '../data/vendors';
import { getLineItemsForInvoice } from '../data/invoiceLineItems';
import { getBreachedSLAsForMonth } from '../data/slaPerformance';
import { invoiceDecisions } from '../data/invoiceDecisions';
import { generateVirtualLineItems } from '../utils/virtualLineItems';

interface InvoiceDashboardProps {
  dashboardState: DashboardState;
  isProcessing: boolean;
}

export const InvoiceDashboard: React.FC<InvoiceDashboardProps> = ({
  dashboardState,
  isProcessing,
}) => {
  const [activeKpi, setActiveKpi] = useState<KpiType>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);
  const [selectedContract, setSelectedContract] = useState<string | null>(null);
  const [showImpactedInvoices, setShowImpactedInvoices] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    dateRange: '01 Oct – 31 Oct',
    status: 'All',
    riskLevel: 'All',
    vendor: 'All vendors',
    region: 'All regions',
  });

  // Reset selections when dashboard mode changes
  useEffect(() => {
    setSelectedVendor(null);
    setSelectedContract(null);
    setActiveKpi(null);
    setShowImpactedInvoices(false);
  }, [dashboardState.filterApplied]);

  // Get unique vendor names from real data
  const vendorNames = useMemo(() => {
    return Array.from(new Set(vendors.map((v) => v.vendorName))).sort();
  }, []);

  // Filter invoices based on query, KPI selection, and filter chips
  const filteredInvoices = useMemo(() => {
    let result = [...realInvoices];

    // If a query filter is applied, apply query-specific filtering first
    if (dashboardState.filterApplied) {
      const query = dashboardState.filterApplied.toLowerCase();
      
      if (query.includes('due date') || query.includes('work queue')) {
        // Filter to October due dates
        result = result.filter((inv) => {
          const dueDate = new Date(inv.dueDate);
          return dueDate.getMonth() === 9 && dueDate.getFullYear() === 2025; // October 2025
        });
      } else if (query.includes('overbilling analysis')) {
        // Filter to Q4 2025 invoices (Oct-Dec based on invoice date)
        const quarterStart = new Date('2025-10-01');
        const quarterEnd = new Date('2025-12-31');
        result = result.filter((inv) => {
          const invDate = new Date(inv.invoiceDate);
          return invDate >= quarterStart && invDate <= quarterEnd;
        });
        
        // Only show invoices with potential savings (discrepancies)
        result = result.filter((inv) => inv.potentialSavings > 0);
        
        // If no vendor is specifically selected from chart click, default to top vendor
        if (!selectedVendor) {
          // Calculate which vendor has highest overbilling in Q4
          const vendorOverbilling: Record<string, number> = {};
          result.forEach((inv) => {
            vendorOverbilling[inv.vendorName] = (vendorOverbilling[inv.vendorName] || 0) + inv.potentialSavings;
          });
          
          // Get top vendor
          const topVendorEntry = Object.entries(vendorOverbilling).sort((a, b) => b[1] - a[1])[0];
          if (topVendorEntry) {
            const topVendorName = topVendorEntry[0];
            result = result.filter((inv) => inv.vendorName === topVendorName);
          }
        }
      } else if (query.includes('sla breach')) {
        // In SLA mode, don't filter invoices here
        // SLA data is handled separately via slaBreachData
        // Only filter invoices if we're showing impacted invoices (handled by impactedInvoices useMemo)
        result = []; // Clear invoice results since we're showing SLA table
      } else if (query.includes('repeated invoice disputes') || query.includes('repeated disputes')) {
        // DISPUTES MODE: Filter to Q4 2025 disputed invoices only
        const quarterStart = new Date('2025-10-01');
        const quarterEnd = new Date('2025-12-31');
        
        // Get disputed invoice IDs from Q4 2025
        const disputedInvoiceIds = new Set(
          invoiceDecisions
            .filter((decision) => {
              const decisionDate = new Date(decision.decisionDate);
              return (
                decision.finalAction === 'Open dispute' &&
                decisionDate >= quarterStart &&
                decisionDate <= quarterEnd
              );
            })
            .map((decision) => decision.invoiceId)
        );
        
        // Filter to only disputed invoices
        result = result.filter((inv) => disputedInvoiceIds.has(inv.invoiceId));
        
        // If a specific contract is selected from chart click, filter to that contract
        if (selectedContract) {
          result = result.filter((inv) => inv.contractId === selectedContract);
        } else {
          // If no contract selected, show only the top disputed contract's invoices
          if (dashboardState.disputesData?.contracts && dashboardState.disputesData.contracts.length > 0) {
            const topContract = dashboardState.disputesData.contracts[0];
            result = result.filter((inv) => inv.contractId === topContract.contractId);
          }
        }
      }
    }

    // Apply KPI filter
    if (activeKpi) {
      switch (activeKpi) {
        case 'total':
          // Show all invoices matching date filters (already applied below)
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

    // Apply vendor filter from chart click
    if (selectedVendor) {
      result = result.filter((inv) => inv.vendorName === selectedVendor);
    }

    // Apply chip filters (only if no query filter is active, to avoid conflicts)
    if (!dashboardState.filterApplied) {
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
    }

    return result;
  }, [activeKpi, filters, dashboardState.filterApplied, selectedVendor]);

  // Calculate chart data from filtered invoices OR use dashboardState if a query filter is applied
  const chartData = useMemo(() => {
    // If a query filter is applied, use the chart data from dashboardState
    if (dashboardState.filterApplied) {
      return {
        companiesData: dashboardState.companiesData,
        regionsData: dashboardState.regionsData,
      };
    }

    // Otherwise, calculate from filteredInvoices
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
  }, [filteredInvoices, dashboardState]);

  // Calculate metrics from filtered data OR use dashboardState if a query filter is applied
  const calculatedMetrics = useMemo(() => {
    // If a query filter is applied, use the metrics from dashboardState
    if (dashboardState.filterApplied) {
      return dashboardState.metrics;
    }

    // Otherwise, calculate from filteredInvoices
    const totalInvoices = filteredInvoices.length;
    const highRisk = filteredInvoices.filter((inv) => inv.riskLevel === 'High').length;
    const totalSavings = filteredInvoices.reduce((sum, inv) => sum + inv.potentialSavings, 0);
    const overdue = filteredInvoices.filter((inv) => inv.overdueForApproval).length;

    return {
      totalInvoices,
      totalInvoicesDelta: dashboardState.metrics.totalInvoicesDelta,
      highRisk,
      highRiskDelta: dashboardState.metrics.highRiskDelta,
      potentialSavings: `$${Math.round(totalSavings / 1000)}K`,
      potentialSavingsDelta: dashboardState.metrics.potentialSavingsDelta,
      overdue,
      overdueDelta: dashboardState.metrics.overdueDelta,
    };
  }, [filteredInvoices, dashboardState]);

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
    
    // Try to get real line items first
    const realItems = getLineItemsForInvoice(selectedInvoice.invoiceId);
    
    // If no real items exist AND invoice has savings or risk, generate virtual items
    if (realItems.length === 0 && 
        (selectedInvoice.potentialSavings > 0 || selectedInvoice.riskLevel !== 'Low')) {
      return generateVirtualLineItems(selectedInvoice);
    }
    
    return realItems;
  }, [selectedInvoice]);

  // Get SLA breach data if in SLA mode
  const slaBreachData = useMemo(() => {
    if (dashboardState.viewMode !== 'sla') return [];
    
    // Get September 2025 breaches
    const breachedSLAs = getBreachedSLAsForMonth(2025, 8); // September (0-indexed)
    
    // Filter by selected contract if one is chosen
    if (selectedContract) {
      return breachedSLAs.filter((sla) => sla.contractId === selectedContract);
    }
    
    return breachedSLAs;
  }, [dashboardState.viewMode, selectedContract]);

  // Get impacted invoices for SLA mode
  const impactedInvoices = useMemo(() => {
    if (dashboardState.viewMode !== 'sla' || !showImpactedInvoices) return [];
    
    // Get contracts that had breaches in September
    const breachedContracts = new Set(slaBreachData.map((sla) => sla.contractId));
    
    // Find October invoices for these contracts
    return realInvoices.filter((inv) => {
      const invDate = new Date(inv.invoiceDate);
      return (
        invDate.getMonth() === 9 && // October
        invDate.getFullYear() === 2025 &&
        breachedContracts.has(inv.contractId) &&
        (!selectedContract || inv.contractId === selectedContract)
      );
    }).sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }, [dashboardState.viewMode, showImpactedInvoices, slaBreachData, selectedContract]);

  return (
    <>
    <div className={`bg-white rounded-3xl shadow-lg p-8 flex flex-col gap-6 h-full overflow-y-auto transition-opacity duration-300 ${isProcessing ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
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
      {dashboardState.filterApplied && !isProcessing && (
        <div className="px-4 py-3 bg-sirion-teal/10 border border-sirion-teal/20 rounded-2xl">
          <p className="text-sm text-sirion-dark">
            <strong className="font-semibold">Filter applied:</strong>{' '}
            {dashboardState.filterApplied}
          </p>
        </div>
      )}

      {/* Summary Tiles or Skeleton */}
      {isProcessing ? (
        <SkeletonKPITiles />
      ) : (
        <SummaryTiles
          metrics={calculatedMetrics}
          activeKpi={activeKpi}
          onKpiClick={setActiveKpi}
          labels={dashboardState.kpiLabels}
        />
      )}

      {/* Filter Chips or Skeleton */}
      {isProcessing ? (
        <SkeletonFilterBar />
      ) : (
        <FilterChips
          filters={filters}
          onFilterChange={handleFilterChange}
          vendors={vendorNames}
        />
      )}

      {/* Charts or Skeleton */}
      {isProcessing ? (
        <SkeletonCharts />
      ) : (
        <Charts
          companiesData={chartData.companiesData}
          regionsData={chartData.regionsData}
          onVendorClick={(nameOrContract) => {
            // Handle chart clicks based on view mode
            if (dashboardState.viewMode === 'sla' || dashboardState.viewMode === 'disputes') {
              // In SLA or Disputes mode, this is a contract click
              setSelectedContract(selectedContract === nameOrContract ? null : nameOrContract);
              setSelectedVendor(null); // Clear vendor selection
            } else {
              // In other modes, this is a vendor click
              setSelectedVendor(selectedVendor === nameOrContract ? null : nameOrContract);
              setSelectedContract(null); // Clear contract selection
            }
            setActiveKpi(null); // Clear KPI filter when clicking chart
          }}
          chartTitles={dashboardState.chartTitles}
        />
      )}

      {/* SLA Mode Toggle */}
      {dashboardState.viewMode === 'sla' && (
        <div className="flex items-center justify-between px-4 py-3 bg-blue-50 border border-blue-200 rounded-2xl">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showImpactedInvoices}
                onChange={(e) => setShowImpactedInvoices(e.target.checked)}
                className="w-4 h-4 text-sirion-teal rounded focus:ring-sirion-teal"
              />
              <span className="text-sm font-medium text-gray-700">
                Show impacted invoices
              </span>
            </label>
            {selectedContract && (
              <span className="text-xs text-gray-600 bg-white px-2 py-1 rounded-full">
                Contract: {selectedContract}
              </span>
            )}
          </div>
          {showImpactedInvoices && (
            <span className="text-xs text-blue-700">
              Showing October invoices for breached contracts
            </span>
          )}
        </div>
      )}

      {/* Table or Skeleton */}
      {isProcessing ? (
        <SkeletonTable />
      ) : dashboardState.viewMode === 'sla' ? (
        showImpactedInvoices ? (
          <InvoiceTable 
            invoices={impactedInvoices} 
            onInvoiceClick={handleInvoiceClick}
            sortByDueDate={true}
          />
        ) : (
          <SLATable slaPerformance={slaBreachData} sortByCredits={true} />
        )
      ) : dashboardState.viewMode === 'contracts' ? (
        <ContractTable invoices={filteredInvoices} />
      ) : dashboardState.viewMode === 'disputes' ? (
        selectedContract ? (
          <InvoiceTable 
            invoices={filteredInvoices} 
            onInvoiceClick={handleInvoiceClick}
            sortBySavings={true}
          />
        ) : (
          <DisputesContractTable 
            contracts={dashboardState.disputesData?.contracts || []}
            onContractClick={(contract) => setSelectedContract(contract.contractId)}
          />
        )
      ) : (
        <InvoiceTable 
          invoices={filteredInvoices} 
          onInvoiceClick={handleInvoiceClick}
          sortByDueDate={dashboardState.filterApplied?.includes('Due Date') || false}
          sortBySavings={dashboardState.filterApplied?.includes('Overbilling Analysis') || false}
        />
      )}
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

