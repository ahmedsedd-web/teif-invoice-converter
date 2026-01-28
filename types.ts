
export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  totalAmount: number;
}

export interface PartyDetails {
  name: string;
  address: string;
  matriculeFiscal: string;
}

export interface InvoiceData {
  invoiceNumber: string;
  issueDate: string;
  currency: string;
  supplier: PartyDetails;
  client: PartyDetails;
  lineItems: InvoiceLineItem[];
  netAmount: number;
  taxTotal: number;
  stampDuty: number;
  totalPayable: number;
}

export interface ExtractionResult {
  extractedData: InvoiceData;
  ublXml: string;
}
