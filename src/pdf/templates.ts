import type { Company, LineItem, Quotation, Invoice, Purchase, CreditNote, DebitNote } from '../types';
import { calculateTotals } from '../utils';

function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function lineItemsToHtml(items: LineItem[]): string {
  const { calculatedItems, grandTotal } = calculateTotals(items);
  const rows = calculatedItems
    .map(
      (item, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${item.itemName}${item.description ? `<br/><small>${item.description}</small>` : ''}</td>
      <td>${item.quantity}</td>
      <td>${formatCurrency(item.unitPrice)}</td>
      <td>${item.gstPercentage}%</td>
      <td>${item.discountPercentage}%</td>
      <td>${formatCurrency(item.total)}</td>
    </tr>`
    )
    .join('');

  return `
    <table class="items-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Item</th>
          <th>Qty</th>
          <th>Rate</th>
          <th>GST</th>
          <th>Disc</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
    <div class="total-section">
      <div class="total-row"><span>Subtotal:</span><span>${formatCurrency(calculatedItems.reduce((s, i) => s + i.subtotal, 0))}</span></div>
      <div class="total-row"><span>Discount:</span><span>${formatCurrency(calculatedItems.reduce((s, i) => s + i.discountAmount, 0))}</span></div>
      <div class="total-row"><span>GST:</span><span>${formatCurrency(calculatedItems.reduce((s, i) => s + i.gstAmount, 0))}</span></div>
      <div class="grand-total"><span>Grand Total:</span><span>${formatCurrency(grandTotal)}</span></div>
    </div>`;
}

function headerFooterHtml(
  company: Company | null,
  title: string
): { header: string; footer: string } {
  const header = `
    <div class="company-header">
      ${company?.companyName ? `<h1>${company.companyName}</h1>` : ''}
      ${company?.address ? `<p>${company.address}</p>` : ''}
      ${company?.email ? `<p>Email: ${company.email}</p>` : ''}
      ${company?.phoneNumber ? `<p>Phone: ${company.phoneNumber}</p>` : ''}
      ${company?.gstNumber ? `<p>GST: ${company.gstNumber}</p>` : ''}
      ${company?.panNumber ? `<p>PAN: ${company.panNumber}</p>` : ''}
    </div>
    <h2 class="doc-title">${title}</h2>`;

  const footer = `
    <div class="footer">
      ${company?.bankDetails ? `<div class="bank-details"><strong>Bank Details:</strong> ${company.bankDetails}</div>` : ''}
      ${company?.termsConditions ? `<div class="terms"><strong>Terms & Conditions:</strong> ${company.termsConditions}</div>` : ''}
      ${company?.digitalSignature ? `<div class="signature"><strong>Digital Signature:</strong><br/><img src="${company.digitalSignature}" height="50"/></div>` : ''}
      <div class="page-footer">This is a computer-generated document</div>
    </div>`;

  return { header, footer };
}

function getStyles(): string {
  return `
    <style>
      @page { margin: 20px; size: A4; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { font-family: 'Helvetica', Arial, sans-serif; font-size: 12px; color: #333; padding: 20px; }
      .company-header { text-align: center; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid #111111; }
      .company-header h1 { font-size: 22px; color: #111111; margin-bottom: 5px; }
      .company-header p { font-size: 11px; color: #555; margin: 2px 0; }
      .doc-title { text-align: center; font-size: 18px; color: #111111; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; }
      .doc-info { display: flex; justify-content: space-between; margin-bottom: 20px; }
      .doc-info .left, .doc-info .right { width: 48%; }
      .doc-info p { margin: 3px 0; font-size: 11px; }
      .info-label { color: #666; }
      .customer-section { margin-bottom: 20px; padding: 10px; background: #f8f9fa; border-radius: 5px; border-left: 3px solid #111111; }
      .customer-section h3 { font-size: 13px; color: #111111; margin-bottom: 5px; }
      .customer-section p { font-size: 11px; color: #555; margin: 2px 0; }
      table.items-table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
      table.items-table th { background: #111111; color: white; padding: 8px 6px; font-size: 11px; text-align: left; }
      table.items-table td { padding: 6px; border-bottom: 1px solid #e0e0e0; font-size: 11px; }
      table.items-table tr:nth-child(even) { background: #f8f9fa; }
      table.items-table small { color: #999; }
      .total-section { width: 300px; margin-left: auto; margin-bottom: 20px; }
      .total-row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 12px; }
      .grand-total { display: flex; justify-content: space-between; padding: 8px 0; font-size: 16px; font-weight: bold; border-top: 2px solid #111111; margin-top: 4px; color: #111111; }
      .footer { margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; }
      .bank-details { margin-bottom: 8px; font-size: 10px; color: #666; }
      .terms { margin-bottom: 8px; font-size: 10px; color: #666; }
      .signature { margin-top: 15px; text-align: right; font-size: 11px; }
      .page-footer { text-align: center; margin-top: 20px; font-size: 9px; color: #999; }
      .note-section { margin-top: 10px; font-size: 11px; color: #666; padding: 8px; background: #fff3cd; border-radius: 4px; }
    </style>`;
}

export function quotationPdfHtml(quotation: Quotation, company: Company | null): string {
  const { header, footer } = headerFooterHtml(company, 'Quotation');
  return `
    <html><head>${getStyles()}</head><body>
      ${header}
      <div class="doc-info">
        <div class="left">
          <p><span class="info-label">Quotation No:</span> ${quotation.quotationNumber}</p>
          <p><span class="info-label">Date:</span> ${formatDate(quotation.date)}</p>
        </div>
        <div class="right">
          <p><span class="info-label">Valid Until:</span> ${formatDate(quotation.validUntil)}</p>
          <p><span class="info-label">Status:</span> ${quotation.status.toUpperCase()}</p>
        </div>
      </div>
      <div class="customer-section">
        <h3>Customer Details</h3>
        <p><strong>${quotation.customerName}</strong></p>
        ${quotation.customerAddress ? `<p>${quotation.customerAddress}</p>` : ''}
        ${quotation.customerGst ? `<p>GST: ${quotation.customerGst}</p>` : ''}
      </div>
      ${lineItemsToHtml(quotation.lineItems)}
      ${quotation.notes ? `<div class="note-section"><strong>Notes:</strong> ${quotation.notes}</div>` : ''}
      ${footer}
    </body></html>`;
}

export function invoicePdfHtml(invoice: Invoice, company: Company | null): string {
  const { header, footer } = headerFooterHtml(company, 'Tax Invoice');
  return `
    <html><head>${getStyles()}</head><body>
      ${header}
      <div class="doc-info">
        <div class="left">
          <p><span class="info-label">Invoice No:</span> ${invoice.invoiceNumber}</p>
          <p><span class="info-label">Invoice Date:</span> ${formatDate(invoice.invoiceDate)}</p>
        </div>
        <div class="right">
          <p><span class="info-label">Due Date:</span> ${formatDate(invoice.dueDate)}</p>
          <p><span class="info-label">Status:</span> ${invoice.status.toUpperCase()}</p>
        </div>
      </div>
      <div class="customer-section">
        <h3>Bill To</h3>
        <p><strong>${invoice.customerName}</strong></p>
        ${invoice.customerAddress ? `<p>${invoice.customerAddress}</p>` : ''}
        ${invoice.customerGst ? `<p>GST: ${invoice.customerGst}</p>` : ''}
      </div>
      ${lineItemsToHtml(invoice.lineItems)}
      ${invoice.notes ? `<div class="note-section"><strong>Notes:</strong> ${invoice.notes}</div>` : ''}
      ${footer}
    </body></html>`;
}

export function purchasePdfHtml(purchase: Purchase, company: Company | null): string {
  const { header, footer } = headerFooterHtml(company, 'Purchase Bill');
  return `
    <html><head>${getStyles()}</head><body>
      ${header}
      <div class="doc-info">
        <div class="left">
          <p><span class="info-label">Bill No:</span> ${purchase.billNumber}</p>
          <p><span class="info-label">Date:</span> ${formatDate(purchase.date)}</p>
        </div>
        <div class="right">
          <p><span class="info-label">Status:</span> ${purchase.status.toUpperCase()}</p>
        </div>
      </div>
      <div class="customer-section">
        <h3>Vendor Details</h3>
        <p><strong>${purchase.vendorName}</strong></p>
        ${purchase.vendorGstNumber ? `<p>GST: ${purchase.vendorGstNumber}</p>` : ''}
      </div>
      ${lineItemsToHtml(purchase.lineItems)}
      ${purchase.notes ? `<div class="note-section"><strong>Notes:</strong> ${purchase.notes}</div>` : ''}
      ${footer}
    </body></html>`;
}

export function creditNotePdfHtml(note: CreditNote, company: Company | null): string {
  const { header, footer } = headerFooterHtml(company, 'Credit Note');
  return `
    <html><head>${getStyles()}</head><body>
      ${header}
      <div class="doc-info">
        <div class="left">
          <p><span class="info-label">Credit Note No:</span> ${note.creditNoteNumber}</p>
          <p><span class="info-label">Date:</span> ${formatDate(note.date)}</p>
        </div>
        <div class="right">
          <p><span class="info-label">Status:</span> ${note.status.toUpperCase()}</p>
        </div>
      </div>
      <div class="customer-section">
        <h3>Customer</h3>
        <p><strong>${note.customerName}</strong></p>
      </div>
      <div class="note-section" style="margin-bottom:15px;">
        <strong>Reason:</strong> ${note.reason}
      </div>
      <div class="total-section" style="width:100%;">
        <div class="grand-total" style="border-top-color:#F59E0B;color:#F59E0B;">
          <span>Credit Amount:</span><span>₹${note.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>
      ${footer}
    </body></html>`;
}

export function debitNotePdfHtml(note: DebitNote, company: Company | null): string {
  const { header, footer } = headerFooterHtml(company, 'Debit Note');
  return `
    <html><head>${getStyles()}</head><body>
      ${header}
      <div class="doc-info">
        <div class="left">
          <p><span class="info-label">Debit Note No:</span> ${note.debitNoteNumber}</p>
          <p><span class="info-label">Date:</span> ${formatDate(note.date)}</p>
        </div>
        <div class="right">
          <p><span class="info-label">Status:</span> ${note.status.toUpperCase()}</p>
        </div>
      </div>
      <div class="customer-section">
        <h3>Vendor</h3>
        <p><strong>${note.vendorName}</strong></p>
      </div>
      <div class="note-section" style="margin-bottom:15px;">
        <strong>Reason:</strong> ${note.reason}
      </div>
      <div class="total-section" style="width:100%;">
        <div class="grand-total" style="border-top-color:#EF4444;color:#EF4444;">
          <span>Debit Amount:</span><span>₹${note.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>
      ${footer}
    </body></html>`;
}
