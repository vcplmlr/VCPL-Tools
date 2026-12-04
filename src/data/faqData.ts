import { SITE_CONTACT } from './legalPagesData.ts';
import { PUBLIC_TOOLS_CATALOG } from './toolsCatalog.ts';

export type FaqTopic = 'All' | 'Privacy & Security' | 'Banking & Tax' | 'PDF & Image' | 'General';

export interface FaqItem {
  id: string;
  topic: Exclude<FaqTopic, 'All'>;
  question: string;
  answer: string;
}

export const FAQ_TOPICS: FaqTopic[] = [
  'All',
  'Privacy & Security',
  'Banking & Tax',
  'PDF & Image',
  'General',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'privacy-client-side',
    topic: 'Privacy & Security',
    question: 'Are my PDF, Excel, tax, and bank files uploaded to any server?',
    answer:
      'No. All file-processing tools on VCPL Tools execute 100% locally inside your web browser using client-side libraries (PDF.js, pdf-lib, SheetJS/xlsx, and HTML5 Canvas). Your invoices, Form 26AS statements, GSTR-2B files, bank slip data, and images stay strictly in your device memory and are never uploaded to or stored on our servers.',
  },
  {
    id: 'free-no-signup',
    topic: 'General',
    question: `Are all ${PUBLIC_TOOLS_CATALOG.length} tools completely free without signup or watermarks?`,
    answer: `Yes. Every one of our ${PUBLIC_TOOLS_CATALOG.length} browser utilities across Banking, Tax & GST, Calculator Hub, PDF Suite, Image Studio, Typing & Text, QR Utilities, VCPL Enterprise, Special Tools, and Learn Tools works immediately without login, paywalls, daily caps, or forced VCPL watermarks.`,
  },
  {
    id: 'official-affiliation',
    topic: 'Banking & Tax',
    question:
      'Is VCPL Tools affiliated with SBI, HDFC Bank, the Income Tax Department, GSTN, or Tally?',
    answer:
      'No. VCPL Tools is an independent productivity workspace. References to SBI, HDFC Bank, Form 26AS, TRACES, GSTR-1, GSTR-2B, or Tally are strictly for format identification and workflow compatibility. Always verify bank account details, deposit slip fields, GST figures, and tax calculations independently before filing or transacting.',
  },
  {
    id: 'supported-banks',
    topic: 'Banking & Tax',
    question: 'Which bank deposit slip formats are currently supported?',
    answer:
      'VCPL Tools currently provides dedicated printable A4 deposit slip layouts and Bulk Excel batch slip generation for State Bank of India (SBI) and HDFC Bank—covering cash denominations, cheque, and DD entries—plus a Pan-India IFSC & MICR branch directory lookup.',
  },
  {
    id: 'tax-gst-excel',
    topic: 'Banking & Tax',
    question:
      'How do PDF to Excel Convertor Form 26AS, GSTR-1 Return Prep, GSTR-2B vs Tally Reconciler, Invoice to Excel, and DMS vs Tally work?',
    answer:
      'Each tax and audit engine parses your PDF, JSON, CSV, or Excel files right inside your browser tab, normalizes GSTINs, invoice dates, taxable values, and TDS/ITC columns, and exports clean multi-sheet .xlsx audit workbooks or GST portal GSTR-1 JSON ready for Tally Prime or CA review—with zero cloud exposure.',
  },
  {
    id: 'image-transparency',
    topic: 'PDF & Image',
    question: 'Do PNG Crop, WEBP Crop, and Background Remover preserve transparency?',
    answer:
      'Yes. Transparent PNG and WEBP alpha channels are preserved cleanly throughout cropping, resizing, rotation/flipping, and background removal. When exporting to JPG (which does not support alpha transparency), you can choose a crisp white or custom solid background fill.',
  },
  {
    id: 'pdf-unlock-security',
    topic: 'PDF & Image',
    question: 'Can PDF Unlocker decrypt password-protected bank statements or e-Aadhaar PDFs?',
    answer:
      'Yes—when you supply the authorized open password, PDF Unlocker decrypts the document locally in browser memory and lets you download an unlocked copy without transmitting your password or statement over the internet. You can also apply AES-256 encryption using PDF Password Protector.',
  },
  {
    id: 'local-storage-data',
    topic: 'Privacy & Security',
    question: 'Where are my favorite tools, recent history, and invoice templates saved?',
    answer:
      'Preferences such as starred favorites, recent tool shortcuts, cookie consent state, and saved invoice header defaults are stored strictly in your own browser localStorage. You can erase all locally saved data anytime via Cookie Preferences in the footer.',
  },
  {
    id: 'support-contact',
    topic: 'General',
    question: 'How can I get help if a calculation, slip layout, or file import has an issue?',
    answer: `You can click the floating WhatsApp Support Chat icon at the bottom-left corner of any page to open WhatsApp directly with no prefilled text, or email ${SITE_CONTACT.developer} (${SITE_CONTACT.developerEmail}) / ${SITE_CONTACT.ideation} (${SITE_CONTACT.ideationEmail}).`,
  },
];
