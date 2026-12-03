// Sample data only. This prototype does not process real documents.

export const lc = {
  number: '0123/26',
  issuingBank: 'Example Bank AG, Hamburg (SWIFT: EXMPDEHH)',
  applicant: 'Nordic Apparel GmbH, Hamburg',
  beneficiary: 'Karnaphuli Textiles Ltd, Chattogram',
  fields: [
    { code: '32B', en: 'LC amount', bn: 'এলসি-র অঙ্ক', value: 'USD 100,000.00' },
    { code: '39A', en: 'Amount tolerance', bn: 'অঙ্কের সহনসীমা', value: '5/5 (±5%)' },
    { code: '44C', en: 'Latest shipment date', bn: 'সর্বশেষ শিপমেন্টের তারিখ', value: '15 Mar 2026' },
    { code: '31D', en: 'Expiry date and place', bn: 'মেয়াদ শেষের তারিখ ও স্থান', value: '05 Apr 2026, Bangladesh' },
    { code: '44E', en: 'Port of loading', bn: 'লোডিং বন্দর', value: 'Chattogram, Bangladesh' },
    { code: '44F', en: 'Port of discharge', bn: 'খালাসের বন্দর', value: 'Hamburg, Germany' },
    { code: '45A', en: 'Goods', bn: 'পণ্যের বর্ণনা', value: "Men's cotton shirts, 9,580 pcs" },
  ],
  required: [
    { id: 'invoice', en: 'Commercial invoice, signed, 3 copies', bn: 'কমার্শিয়াল ইনভয়েস, স্বাক্ষরিত, ৩ কপি' },
    { id: 'boe', en: 'Bill of exchange (draft) for invoice value', bn: 'ইনভয়েস মূল্যের বিল অব এক্সচেঞ্জ (ড্রাফট)' },
    { id: 'pl', en: 'Packing list, 3 copies', bn: 'প্যাকিং লিস্ট, ৩ কপি' },
    { id: 'bl', en: 'Full set clean on-board Bill of Lading', bn: 'ফুল সেট ক্লিন অন-বোর্ড বিল অব লেডিং' },
    { id: 'coo', en: 'Certificate of origin, signed by chamber of commerce', bn: 'চেম্বার অব কমার্সের স্বাক্ষরিত সার্টিফিকেট অব অরিজিন' },
  ],
}

export const documents = [
  {
    id: 'invoice', en: 'Commercial invoice', bn: 'কমার্শিয়াল ইনভয়েস', file: 'INV-2026-0311.pdf',
    rows: [
      ['Invoice no.', 'INV-2026-0311'],
      ['LC no.', '0123/26'],
      ['Goods', "Men's cotton shirts"],
      ['Quantity', '9,580 pcs'],
      ['Amount', 'USD 95,800.00'],
      ['Signed', 'Yes'],
    ],
  },
  {
    id: 'boe', en: 'Bill of exchange', bn: 'বিল অব এক্সচেঞ্জ', file: 'BOE-0311.pdf',
    rows: [
      ['Drawn under', 'LC 0123/26'],
      ['Drawee', 'Example Bank AG, Hamburg'],
      ['Tenor', 'At sight'],
      ['Amount', 'USD 98,500.00'],
      ['Signed', 'Yes'],
    ],
  },
  {
    id: 'pl', en: 'Packing list', bn: 'প্যাকিং লিস্ট', file: 'PL-0311.pdf',
    rows: [
      ['LC no.', '0123/26'],
      ['Goods', 'Mens Cotton Shirts'],
      ['Cartons', '479'],
      ['Quantity', '9,580 pcs'],
      ['Gross weight', '12,500 kg'],
    ],
  },
  {
    id: 'bl', en: 'Bill of Lading', bn: 'বিল অব লেডিং', file: 'BL-CTG-HAM-7781.pdf',
    rows: [
      ['B/L no.', 'CTGHAM7781'],
      ['Port of loading', 'Chattogram, Bangladesh'],
      ['Port of discharge', 'Hamburg, Germany'],
      ['Shipped on board', '18 Mar 2026'],
      ['Gross weight', '12,600 kg'],
      ['Clean', 'Yes'],
    ],
  },
  {
    id: 'coo', en: 'Certificate of origin', bn: 'সার্টিফিকেট অব অরিজিন', file: 'COO-0311.pdf',
    rows: [
      ['Issued by', 'Chattogram Chamber of Commerce'],
      ['Country of origin', 'Bangladesh'],
      ['Goods', "Men's cotton shirts"],
      ['Signature and seal', 'Missing'],
    ],
  },
]

// severity: red = discrepancy, amber = needs human review, green = passed
export const findings = [
  {
    id: 'amount', severity: 'red', doc: 'boe', row: 'Amount',
    title: { en: 'Amount mismatch', bn: 'অঙ্কের অমিল' },
    detail: {
      en: 'Bill of exchange USD 98,500.00 vs commercial invoice USD 95,800.00',
      bn: 'বিল অব এক্সচেঞ্জে USD 98,500.00, কিন্তু কমার্শিয়াল ইনভয়েসে USD 95,800.00',
    },
    rule: {
      en: 'Data in one document must not conflict with another (UCP 600 Art. 14(d)). The LC asks for a draft for the invoice value (field 46A).',
      bn: 'এক কাগজের তথ্য আরেক কাগজের সাথে সাংঘর্ষিক হতে পারবে না (UCP 600 Art. 14(d))। এলসি ইনভয়েস মূল্যের ড্রাফট চেয়েছে (ফিল্ড 46A)।',
    },
    fix: {
      en: 'Reissue the bill of exchange for USD 95,800.00.',
      bn: 'বিল অব এক্সচেঞ্জ USD 95,800.00-তে নতুন করে তৈরি করুন।',
    },
    resolved: { en: 'Bill of exchange reissued for USD 95,800.00', bn: 'বিল অব এক্সচেঞ্জ USD 95,800.00-তে সংশোধিত' },
  },
  {
    id: 'late', severity: 'red', doc: 'bl', row: 'Shipped on board',
    title: { en: 'Late shipment', bn: 'দেরিতে শিপমেন্ট' },
    detail: {
      en: 'B/L on-board date 18 Mar 2026 is after the latest shipment date 15 Mar 2026 (field 44C)',
      bn: 'বিল অব লেডিংয়ের অন-বোর্ড তারিখ ১৮ মার্চ ২০২৬, যা সর্বশেষ শিপমেন্টের তারিখ ১৫ মার্চ ২০২৬-এর পরে (ফিল্ড 44C)',
    },
    rule: {
      en: 'Goods must be shipped on or before the latest shipment date in field 44C.',
      bn: 'ফিল্ড 44C-তে দেওয়া সর্বশেষ তারিখের মধ্যে বা আগে পণ্য জাহাজে তুলতে হবে।',
    },
    fix: {
      en: 'This cannot be fixed by editing documents. Ask the buyer for an LC amendment or a discrepancy waiver before presenting.',
      bn: 'কাগজ সংশোধন করে এটা ঠিক হবে না। জমা দেওয়ার আগে বায়ারের কাছে এলসি সংশোধন বা ডিসক্রেপেন্সি মওকুফ চেয়ে নিন।',
    },
    resolved: { en: 'LC amended: latest shipment date extended to 20 Mar 2026', bn: 'এলসি সংশোধিত: সর্বশেষ শিপমেন্টের তারিখ ২০ মার্চ ২০২৬ পর্যন্ত বাড়ানো হয়েছে' },
  },
  {
    id: 'weight', severity: 'red', doc: 'pl', row: 'Gross weight',
    title: { en: 'Weight conflict', bn: 'ওজনের অমিল' },
    detail: {
      en: 'Packing list 12,500 kg vs Bill of Lading 12,600 kg',
      bn: 'প্যাকিং লিস্টে ১২,৫০০ কেজি, কিন্তু বিল অব লেডিংয়ে ১২,৬০০ কেজি',
    },
    rule: {
      en: 'Data in one document must not conflict with another (UCP 600 Art. 14(d)).',
      bn: 'এক কাগজের তথ্য আরেক কাগজের সাথে সাংঘর্ষিক হতে পারবে না (UCP 600 Art. 14(d))।',
    },
    fix: {
      en: 'Confirm the actual gross weight with your freight forwarder, then correct the packing list or the B/L.',
      bn: 'ফ্রেইট ফরোয়ার্ডারের কাছ থেকে আসল গ্রস ওজন নিশ্চিত করে প্যাকিং লিস্ট বা বিল অব লেডিং ঠিক করুন।',
    },
    resolved: { en: 'Packing list corrected to 12,600 kg', bn: 'প্যাকিং লিস্ট ১২,৬০০ কেজিতে সংশোধিত' },
  },
  {
    id: 'sign', severity: 'red', doc: 'coo', row: 'Signature and seal',
    title: { en: 'Missing signature', bn: 'স্বাক্ষর নেই' },
    detail: {
      en: 'Certificate of origin is not signed as the LC requires (field 46A)',
      bn: 'এলসি-র শর্ত অনুযায়ী সার্টিফিকেট অব অরিজিনে স্বাক্ষর নেই (ফিল্ড 46A)',
    },
    rule: {
      en: 'Every document listed in field 46A must be issued exactly as the LC describes it.',
      bn: 'ফিল্ড 46A-তে চাওয়া প্রতিটি কাগজ এলসি-তে যেভাবে বলা আছে, ঠিক সেভাবেই হতে হবে।',
    },
    fix: {
      en: 'Have the certificate signed and sealed by the chamber of commerce.',
      bn: 'চেম্বার অব কমার্স থেকে সার্টিফিকেটে স্বাক্ষর ও সিল নিন।',
    },
    resolved: { en: 'Signed and sealed certificate uploaded', bn: 'স্বাক্ষর ও সিলসহ সার্টিফিকেট আপলোড হয়েছে' },
  },
  {
    id: 'desc', severity: 'amber', doc: 'pl', row: 'Goods',
    title: { en: 'Please review', bn: 'যাচাই করুন' },
    detail: {
      en: `Packing list says "Mens Cotton Shirts"; the LC says "Men's cotton shirts"`,
      bn: `প্যাকিং লিস্টে "Mens Cotton Shirts", কিন্তু এলসি-তে "Men's cotton shirts"`,
    },
    rule: {
      en: 'Documents other than the invoice may describe goods in general terms that do not conflict with the LC (UCP 600 Art. 14(e)). Likely acceptable.',
      bn: 'ইনভয়েস ছাড়া অন্য কাগজে পণ্যের বর্ণনা সাধারণ ভাষায় হতে পারে, যদি এলসি-র সাথে সাংঘর্ষিক না হয় (UCP 600 Art. 14(e))। সম্ভবত গ্রহণযোগ্য।',
    },
    fix: {
      en: 'AI confidence is medium, so a person should confirm.',
      bn: 'AI-এর নিশ্চয়তা মাঝারি, তাই একজন মানুষকে নিশ্চিত করতে হবে।',
    },
    resolved: { en: 'Reviewed: accepted as a non-conflicting description', bn: 'যাচাই হয়েছে: সাংঘর্ষিক নয় বলে গৃহীত' },
  },
  {
    id: 'tol', severity: 'green', doc: 'invoice', row: 'Amount',
    title: { en: 'Amount within LC', bn: 'অঙ্ক এলসি-র মধ্যে' },
    detail: {
      en: 'Invoice USD 95,800.00 is within USD 100,000.00 ±5% (fields 32B, 39A)',
      bn: 'ইনভয়েসের USD 95,800.00, এলসি-র USD 100,000.00 ±৫%-এর মধ্যে (ফিল্ড 32B, 39A)',
    },
    rule: { en: 'Passed.', bn: 'পাস।' },
    fix: { en: 'No action needed.', bn: 'কিছু করতে হবে না।' },
    resolved: { en: 'Passed', bn: 'পাস' },
  },
  {
    id: 'present', severity: 'green', doc: 'bl', row: 'Shipped on board',
    title: { en: 'Presented in time', bn: 'সময়মতো জমা' },
    detail: {
      en: 'Presentation is within 21 days of shipment and before the LC expiry (UCP 600 Art. 14(c))',
      bn: 'শিপমেন্টের ২১ দিনের মধ্যে এবং এলসি-র মেয়াদ শেষের আগে জমা (UCP 600 Art. 14(c))',
    },
    rule: { en: 'Passed.', bn: 'পাস।' },
    fix: { en: 'No action needed.', bn: 'কিছু করতে হবে না।' },
    resolved: { en: 'Passed', bn: 'পাস' },
  },
]
