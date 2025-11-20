import { SLAPerformance } from './types';

// Real SLA performance data from your Excel file (35 performance records)
export const slaPerformance: SLAPerformance[] = [
  { contractId: 'C000003', slaId: 'C000003-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 1.34, breached: true, calculatedCreditAmt: 5739190 },
  { contractId: 'C000010', slaId: 'C000010-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 1.29, breached: true, calculatedCreditAmt: 5739190 },
  { contractId: 'C000024', slaId: 'C000024-UPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 99.39, breached: true, calculatedCreditAmt: 2379360 },
  { contractId: 'C000008', slaId: 'C000008-UPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 98.98, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000008', slaId: 'C000008-UPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 99.39, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000017', slaId: 'C000017-UPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 98.75, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000003', slaId: 'C000003-UPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 98.63, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000004', slaId: 'C000004-RESPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 0.51, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000008', slaId: 'C000008-UPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 99.9, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000015', slaId: 'C000015-UPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 99.16, breached: true, calculatedCreditAmt: 18897980 },
  { contractId: 'C000010', slaId: 'C000010-UPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 99.41, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000007', slaId: 'C000007-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 1.27, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000003', slaId: 'C000003-UPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 98.58, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000018', slaId: 'C000018-RESPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 0.64, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000015', slaId: 'C000015-UPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 99.31, breached: true, calculatedCreditAmt: 14160860 },
  { contractId: 'C000022', slaId: 'C000022-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 0.84, breached: true, calculatedCreditAmt: 18996440 },
  { contractId: 'C000009', slaId: 'C000009-UPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 99.53, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000019', slaId: 'C000019-RESPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 0.6, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000002', slaId: 'C000002-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 0.87, breached: true, calculatedCreditAmt: 16595640 },
  { contractId: 'C000005', slaId: 'C000005-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 1.32, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000006', slaId: 'C000006-UPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 99.76, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000017', slaId: 'C000017-UPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 99.6, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000005', slaId: 'C000005-RESPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 1.04, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000011', slaId: 'C000011-UPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 99.62, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000022', slaId: 'C000022-UPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 99.74, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000021', slaId: 'C000021-RESPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 1.22, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000015', slaId: 'C000015-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 1.08, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000011', slaId: 'C000011-RESPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 0.71, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000017', slaId: 'C000017-RESPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 1.24, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000024', slaId: 'C000024-RESPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 1.29, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000001', slaId: 'C000001-RESPTIME', periodStart: '2025-09-01', periodEnd: '2025-09-30', actualMetricValue: 1, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000009', slaId: 'C000009-RESPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 0.5, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000004', slaId: 'C000004-UPTIME', periodStart: '2025-10-01', periodEnd: '2025-10-31', actualMetricValue: 99.84, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000001', slaId: 'C000001-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 0.74, breached: false, calculatedCreditAmt: 0 },
  { contractId: 'C000006', slaId: 'C000006-RESPTIME', periodStart: '2025-08-01', periodEnd: '2025-08-31', actualMetricValue: 1.47, breached: false, calculatedCreditAmt: 0 },
];

// Helper function to get breached SLAs for a specific month
export const getBreachedSLAsForMonth = (year: number, month: number): SLAPerformance[] => {
  const targetMonth = month.toString().padStart(2, '0');
  const targetYearMonth = `${year}-${targetMonth}`;

  return slaPerformance.filter((sla) => {
    const slaMonth = sla.periodStart.substring(0, 7); // Extract YYYY-MM
    return sla.breached && slaMonth === targetYearMonth;
  });
};
