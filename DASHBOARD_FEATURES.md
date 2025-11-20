# Dashboard Features Guide

## Overview

The Invoice Intelligence Workspace now includes rich filtering, KPI drill-downs, and a comprehensive invoice table that all stay synchronized.

## Features Implemented

### 1. Rich Filter Chips

Located above the charts, these filters allow you to narrow down invoice data:

- **Invoice Date**: Choose date ranges (01 Oct – 31 Oct, 01 Sep – 30 Sep, All dates)
- **Status**: Filter by invoice status (All, Pending review, Auto approved, Disputed, Resolved)
- **Risk Level**: Filter by risk (All, Low, Medium, High)
- **Vendor**: Select specific vendors or view all
- **Region**: Filter by geographic region (All regions, North America, Europe, APAC, LATAM)
- **Advanced Filters**: Button placeholder for future advanced filtering

All filters work together - selecting multiple filters creates an AND condition.

### 2. KPI Drill-Down

Each KPI tile is now **clickable** and acts as a filter:

#### Click any KPI tile to filter the data:

- **Total invoices this month** → Shows all invoices in current date range
- **Flagged for review** → Shows only flagged invoices
- **High risk invoices** → Shows only high-risk invoices
- **Potential savings identified** → Shows invoices with savings > $0
- **Overdue for approval** → Shows overdue invoices

#### Visual Feedback:
- **Hover**: Subtle background tint and shadow
- **Active**: Teal background with ring border
- **Click again**: Deselects the KPI filter

### 3. Invoice Table

A comprehensive table below the charts showing filtered invoices:

#### Columns:
- Invoice ID
- Vendor
- Contract ID (clickable link)
- Invoice Date
- Due Date
- Amount (formatted currency)
- Risk Level (color-coded badge: Green/Yellow/Red)
- Status (color-coded badge)

#### Features:
- Shows count: "Showing X invoices"
- Responsive hover effects on rows
- Empty state when no invoices match filters
- Scrollable for large datasets

### 4. Data Synchronization

All components stay in sync automatically:

```
KPI Selection + Filter Chips
        ↓
  Filtered Invoices
        ↓
   ┌─────────┴─────────┐
   ↓                   ↓
Charts              Table
(dynamic)         (dynamic)
```

**Example Flow:**
1. Click "High risk invoices" KPI (shows 5 invoices)
2. Select "Vendor: Vertex Solutions" (narrows to 3 invoices)
3. Charts update to show only Vertex high-risk data
4. Table displays the 3 matching invoices
5. KPI numbers recalculate based on filtered set

### 5. Mock Data

12 sample invoices with realistic data:
- Various vendors: Vertex Solutions, Acme Inc., Globex Corp, BlueArc Tech, Northwind Labs, TechCorp LATAM
- Different regions: North America, Europe, APAC, LATAM
- Mixed risk levels and statuses
- Dates in September-October 2025
- Amounts ranging from $45K to $115K

## Usage Examples

### Example 1: Find all high-risk overdue invoices
1. Click "High risk invoices" KPI tile
2. Click "Overdue for approval" KPI tile (both are active)
3. Result: Shows invoices that are BOTH high-risk AND overdue

### Example 2: Vendor-specific analysis
1. Select "Vendor: Vertex Solutions" from filter
2. View all Vertex invoices in table
3. Charts show Vertex's regional distribution
4. KPIs show Vertex-specific totals

### Example 3: Regional risk assessment
1. Select "Region: North America" from filter
2. Select "Risk Level: High" from filter
3. Click "Potential savings identified" KPI
4. Result: High-risk North American invoices with savings opportunities

## Technical Implementation

### State Management
- `activeKpi`: Tracks which KPI is selected
- `filters`: Object containing all filter chip values
- `filteredInvoices`: Derived state computed from KPI + filters
- `calculatedMetrics`: KPI numbers recalculated from filtered data
- `chartData`: Chart data derived from filtered invoices

### Performance
- Uses React `useMemo` for all derived calculations
- Only recalculates when dependencies change
- Efficient filtering with multiple conditions

### Styling
- Maintains existing Sirion aesthetic
- Soft rounded cards with teal accents
- Smooth hover/active transitions
- Color-coded badges for quick visual scanning

## Future Enhancements

- [ ] Advanced filters modal with complex conditions
- [ ] Export filtered invoices to CSV/Excel
- [ ] Bulk actions on selected invoices
- [ ] Invoice detail drawer/modal
- [ ] Date picker for custom date ranges
- [ ] Sort table columns
- [ ] Pagination for large datasets
- [ ] Save filter presets

