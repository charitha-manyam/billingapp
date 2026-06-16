export interface Company {
  id: string;
  companyName: string;
  companyLogo?: string;
  gstNumber: string;
  panNumber: string;
  address: string;
  email: string;
  phoneNumber: string;
  bankDetails: string;
  termsConditions: string;
  digitalSignature?: string;
}

export interface Customer {
  id: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  gstNumber: string;
  address: string;
  createdAt: string;
}

export interface LineItem {
  id: string;
  itemName: string;
  description: string;
  quantity: number;
  unitPrice: number;
  gstPercentage: number;
  discountPercentage: number;
}

export interface CalculatedLineItem extends LineItem {
  subtotal: number;
  discountAmount: number;
  gstAmount: number;
  total: number;
}

export interface Quotation {
  id: string;
  quotationNumber: string;
  date: string;
  validUntil: string;
  customerId: string;
  customerName: string;
  customerGst: string;
  customerAddress: string;
  lineItems: LineItem[];
  notes: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'converted';
  createdAt: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  customerId: string;
  customerName: string;
  customerGst: string;
  customerAddress: string;
  lineItems: LineItem[];
  notes: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  quotationId?: string;
  createdAt: string;
}

export interface Purchase {
  id: string;
  vendorName: string;
  vendorGstNumber: string;
  billNumber: string;
  date: string;
  lineItems: LineItem[];
  notes: string;
  status: 'draft' | 'completed' | 'paid';
  paymentMethod?: 'cash' | 'bank_transfer' | 'upi' | 'cheque' | 'other';
  paymentDate?: string;
  createdAt: string;
}

export interface EBill {
  id: string;
  vendorName: string;
  vendorGst?: string;
  billNumber: string;
  billDate: string;
  dueDate?: string;
  amount: number;
  category: string;
  notes?: string;
  status: 'pending' | 'paid' | 'overdue';
  paymentMethod?: 'cash' | 'bank_transfer' | 'upi' | 'cheque' | 'other';
  paymentDate?: string;
  createdAt: string;
}

export interface CreditNote {
  id: string;
  creditNoteNumber: string;
  customerId: string;
  customerName: string;
  date: string;
  reason: string;
  amount: number;
  status: 'draft' | 'issued';
  invoiceId?: string;
  createdAt: string;
}

export interface DebitNote {
  id: string;
  debitNoteNumber: string;
  vendorName: string;
  date: string;
  reason: string;
  amount: number;
  status: 'draft' | 'issued';
  purchaseId?: string;
  createdAt: string;
}

export interface ReportFilter {
  type: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate?: string;
  endDate?: string;
}

export type RootStackParamList = {
  Auth: undefined;
  Login: undefined;
  Main: undefined;
  CompanySetup: undefined;
  Dashboard: undefined;
  SalesHub: undefined;
  MoreHub: undefined;
  CustomerList: undefined;
  AddCustomer: { customer?: Customer } | undefined;
  CustomerDetail: { customerId: string };
  QuotationList: undefined;
  CreateQuotation: undefined;
  QuotationDetail: { quotationId: string };
  InvoiceList: undefined;
  CreateInvoice: { quotationId?: string } | undefined;
  InvoiceDetail: { invoiceId: string };
  PurchaseList: undefined;
  CreatePurchase: undefined;
  PurchaseDetail: { purchaseId: string };
  CreditNoteList: undefined;
  CreateCreditNote: undefined;
  CreditNoteDetail: { creditNoteId: string };
  DebitNoteList: undefined;
  CreateDebitNote: undefined;
  DebitNoteDetail: { debitNoteId: string };
  Reports: undefined;
  Profile: undefined;
  EBillList: undefined;
  AddEBill: undefined;
  EBillDetail: { eBillId: string };
};
