import { Invoice, InvoiceLineItem } from '../data/types';
import { contractPricingTerms } from '../data/contractPricingTerms';

/**
 * Generate virtual line items for invoices that have potential savings or risk
 * but no actual line items to explain the discrepancy.
 * 
 * This creates evidence-based line items using contract pricing terms to justify
 * the risk level and potential savings shown on the invoice.
 */

export function generateVirtualLineItems(invoice: Invoice): InvoiceLineItem[] {
  // Get pricing terms for this contract
  const terms = contractPricingTerms.filter((t) => t.contractId === invoice.contractId);
  
  if (terms.length === 0) {
    // Fallback: If no terms found, return empty (shouldn't happen with proper data)
    return [];
  }

  const virtualItems: InvoiceLineItem[] = [];
  const potentialSavings = invoice.potentialSavings;

  // Determine how many discrepant lines to generate based on risk level
  const numDiscrepantLines = invoice.riskLevel === 'High' ? 2 : 1;
  
  // Pick terms deterministically (for repeatable results)
  const selectedTerms = terms.slice(0, numDiscrepantLines);
  
  // Split savings across lines
  const savingsSplits = numDiscrepantLines === 2 
    ? [potentialSavings * 0.7, potentialSavings * 0.3] 
    : [potentialSavings];

  selectedTerms.forEach((term, index) => {
    const targetSavings = savingsSplits[index];
    
    // Calculate pricing based on contract terms
    const basePrice = term.baseUnitPrice;
    const maxAllowed = basePrice * (1 + term.upliftCapPercent / 100);
    
    // Overbilling percentage between 10% and 15% above cap
    const overbillingPercent = 0.10 + (index * 0.05); // 10% for first, 15% for second
    const billedPrice = maxAllowed * (1 + overbillingPercent);
    
    // Calculate quantity needed to match target savings
    const overbillingPerUnit = billedPrice - maxAllowed;
    const quantity = Math.ceil(targetSavings / overbillingPerUnit);
    
    // Calculate total billed amount
    const billedAmount = billedPrice * quantity;
    
    // Price variance percentage
    const priceVariance = ((billedPrice - basePrice) / basePrice) * 100;
    
    // Create virtual line item
    const lineItem: InvoiceLineItem = {
      invoiceId: invoice.invoiceId,
      lineItemId: `${invoice.invoiceId}-VIRTUAL-${index + 1}`,
      description: `${term.serviceCategory} services`,
      serviceCategory: term.serviceCategory,
      billingPeriodStart: invoice.invoiceDate,
      billingPeriodEnd: invoice.dueDate,
      quantity: quantity,
      unitOfMeasure: term.unitOfMeasure,
      billedUnitPrice: Math.round(billedPrice * 100) / 100,
      billedAmount: Math.round(billedAmount),
      contractUnitPrice: Math.round(basePrice * 100) / 100,
      maxAllowedUnitPrice: Math.round(maxAllowed * 100) / 100,
      priceVariancePercent: Math.round(priceVariance * 10) / 10,
      lineRiskLevel: invoice.riskLevel,
      discrepancyType: 'Rate above contract maximum',
      relatedClauseRef: term.clauseReference,
    };
    
    virtualItems.push(lineItem);
  });

  return virtualItems;
}

/**
 * Calculate total overbilling from a set of line items
 */
export function calculateTotalOverbilling(lineItems: InvoiceLineItem[]): number {
  return lineItems.reduce((sum, item) => {
    const overbilling = (item.billedUnitPrice - item.maxAllowedUnitPrice) * item.quantity;
    return sum + Math.max(0, overbilling);
  }, 0);
}

/**
 * Check if line items are virtual (auto-generated)
 */
export function isVirtualLineItem(lineItem: InvoiceLineItem): boolean {
  return lineItem.lineItemId.includes('-VIRTUAL-');
}

