import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Paths } from 'expo-file-system';
import type { Company, Quotation, Invoice, Purchase, CreditNote, DebitNote } from '../types';
import {
  quotationPdfHtml,
  invoicePdfHtml,
  purchasePdfHtml,
  creditNotePdfHtml,
  debitNotePdfHtml,
} from '../pdf/templates';

async function generatePdf(html: string, fileName: string): Promise<string> {
  const { uri } = await Print.printToFileAsync({ html });
  return uri;
}

export async function sharePdf(uri: string): Promise<void> {
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Share PDF',
    });
  }
}

export async function printPdf(html: string): Promise<void> {
  await Print.printAsync({ html });
}

export async function generateQuotationPdf(
  quotation: Quotation,
  company: Company | null
): Promise<string> {
  const html = quotationPdfHtml(quotation, company);
  return generatePdf(html, `Quotation_${quotation.quotationNumber.replace(/[^a-zA-Z0-9]/g, '_')}`);
}

export async function generateInvoicePdf(
  invoice: Invoice,
  company: Company | null
): Promise<string> {
  const html = invoicePdfHtml(invoice, company);
  return generatePdf(html, `Invoice_${invoice.invoiceNumber.replace(/[^a-zA-Z0-9]/g, '_')}`);
}

export async function generatePurchasePdf(
  purchase: Purchase,
  company: Company | null
): Promise<string> {
  const html = purchasePdfHtml(purchase, company);
  return generatePdf(html, `Purchase_${purchase.billNumber.replace(/[^a-zA-Z0-9]/g, '_')}`);
}

export async function generateCreditNotePdf(
  note: CreditNote,
  company: Company | null
): Promise<string> {
  const html = creditNotePdfHtml(note, company);
  return generatePdf(html, `CreditNote_${note.creditNoteNumber.replace(/[^a-zA-Z0-9]/g, '_')}`);
}

export async function generateDebitNotePdf(
  note: DebitNote,
  company: Company | null
): Promise<string> {
  const html = debitNotePdfHtml(note, company);
  return generatePdf(html, `DebitNote_${note.debitNoteNumber.replace(/[^a-zA-Z0-9]/g, '_')}`);
}
