// Sample data only. This prototype does not process real documents.

// From the team's exporter interview (Dec 2026): one discrepancy cost about
// US$120 in bank fees plus about ৳8,000 in local charges, and 18 days of delay.
export const savings = { taka: '22,000', days: 18 }

export const lc = {
  number: '0123/26',
  issuingBank: 'Example Bank AG, Hamburg (SWIFT: EXMPDEHH)',
  applicant: 'Nordic Leather GmbH, Hamburg',
  beneficiary: 'Karnaphuli Leather Ltd, Chattogram',
  fields: [
    { code: '31C', en: 'Date of issue', bn: 'ইস্যুর তারিখ', value: '10 Feb 2026' },
    { code: '32B', en: 'LC amount', bn: 'এলসি-র অঙ্ক', value: 'USD 100,000.00' },
    { code: '39A', en: 'Amount tolerance', bn: 'অঙ্কের সহনসীমা', value: '5/5 (±5%)' },
    { code: '44C', en: 'Latest shipment date', bn: 'সর্বশেষ শিপমেন্টের তারিখ', value: '15 Mar 2026' },
    { code: '31D', en: 'Expiry date and place', bn: 'মেয়াদ শেষের তারিখ ও স্থান', value: '05 Apr 2026, Bangladesh' },
    { code: '44E', en: 'Port of loading', bn: 'লোডিং বন্দর', value: 'Chattogram, Bangladesh' },
    { code: '44F', en: 'Port of discharge', bn: 'খালাসের বন্দর', value: 'Hamburg, Germany' },
    { code: '45A', en: 'Goods', bn: 'পণ্যের বর্ণনা', value: "Ladies' leather handbags, 1,916 pcs" },
    { code: '43T', en: 'Transhipment', bn: 'ট্রান্সশিপমেন্ট', value: 'Not allowed' },
    { code: '48', en: 'Period for presentation', bn: 'কাগজ জমার সময়', value: '21 days after shipment' },
    { code: '47A', en: 'Additional conditions', bn: 'অতিরিক্ত শর্ত', value: "Payment subject to applicant's acceptance of goods at destination" },
  ],
  required: [
    { id: 'invoice', en: 'Commercial invoice, signed, 3 copies', bn: 'কমার্শিয়াল ইনভয়েস, স্বাক্ষরিত, ৩ কপি' },
    { id: 'boe', en: 'Bill of exchange (draft) for invoice value', bn: 'ইনভয়েস মূল্যের বিল অব এক্সচেঞ্জ (ড্রাফট)' },
    { id: 'pl', en: 'Packing list, 3 copies', bn: 'প্যাকিং লিস্ট, ৩ কপি' },
    { id: 'bl', en: 'Full set clean on-board Bill of Lading', bn: 'ফুল সেট ক্লিন অন-বোর্ড বিল অব লেডিং' },
    { id: 'coo', en: 'Certificate of origin, signed by chamber of commerce', bn: 'চেম্বার অব কমার্সের স্বাক্ষরিত সার্টিফিকেট অব অরিজিন' },
  ],
}

// LC vetting (preview): risks flagged the day the LC arrives, before production.
// Sample results only; in the full product the engine reads the real LC.
export const vetting = {
  profile: { en: 'Your profile: usual production time 35 days', bn: 'আপনার প্রোফাইল: সাধারণত উৎপাদনে ৩৫ দিন লাগে' },
  items: [
    {
      severity: 'red', field: '44C',
      title: { en: 'Shipment window too short', bn: 'শিপমেন্টের সময় খুব কম' },
      detail: {
        en: 'Issued 10 Feb, latest shipment 15 Mar: 33 days, but your production takes about 35 days.',
        bn: 'ইস্যু ১০ ফেব্রুয়ারি, সর্বশেষ শিপমেন্ট ১৫ মার্চ: ৩৩ দিন, অথচ আপনার উৎপাদনে লাগে প্রায় ৩৫ দিন।',
      },
      ask: { en: 'Extend the latest shipment date to 31 Mar and the expiry to 20 Apr.', bn: 'সর্বশেষ শিপমেন্টের তারিখ ৩১ মার্চ আর মেয়াদ ২০ এপ্রিল পর্যন্ত বাড়ানো।' },
      link: { en: 'This is the late-shipment discrepancy that appears in the report later.', bn: 'রিপোর্টে পরে যে দেরিতে শিপমেন্টের ডিসক্রেপেন্সি আসে, এটা সেটাই।' },
    },
    {
      severity: 'amber', field: '43T',
      title: { en: 'Transhipment not allowed', bn: 'ট্রান্সশিপমেন্ট নিষেধ' },
      detail: {
        en: 'Chattogram–Europe cargo usually changes ship at a hub port. Check with your forwarder that a direct route exists.',
        bn: 'চট্টগ্রাম থেকে ইউরোপের মাল সাধারণত কোনো হাব বন্দরে জাহাজ বদলায়। সরাসরি রুট আছে কিনা ফরোয়ার্ডারের কাছে নিশ্চিত হোন।',
      },
      ask: { en: 'Allow transhipment.', bn: 'ট্রান্সশিপমেন্টের অনুমতি।' },
    },
    {
      severity: 'amber', field: '47A',
      title: { en: 'Condition outside your control', bn: 'আপনার নিয়ন্ত্রণের বাইরের শর্ত' },
      detail: {
        en: "\"Payment subject to applicant's acceptance of goods\" names no document. Banks should disregard it (UCP 600 Art. 14(h)), but it invites a dispute.",
        bn: "\"বায়ার পণ্য গ্রহণ করলে তবেই পেমেন্ট\" — এর জন্য কোনো কাগজ চাওয়া হয়নি। ব্যাংকের এটা উপেক্ষা করার কথা (UCP 600 Art. 14(h)), তবে এতে বিরোধের সুযোগ থাকে।",
      },
      ask: { en: 'Delete this condition.', bn: 'শর্তটা বাদ দেওয়া।' },
    },
    {
      severity: 'green', field: '48',
      title: { en: 'Presentation period is standard', bn: 'কাগজ জমার সময় স্বাভাবিক' },
      detail: { en: '21 days after shipment, in line with UCP 600 Art. 14(c).', bn: 'শিপমেন্টের পর ২১ দিন, UCP 600 Art. 14(c)-এর সাথে মিল আছে।' },
    },
  ],
  to: { en: 'The buyer (Nordic Leather GmbH)', bn: 'বায়ার (Nordic Leather GmbH)' },
  msg: {
    en: 'Dear Nordic Leather team, before we start production under LC 0123/26, could you please ask Example Bank AG to amend it: (1) extend the latest shipment date (44C) to 31 Mar 2026 and the expiry (31D) to 20 Apr 2026; (2) allow transhipment (43T); (3) delete the condition in 47A that payment is subject to your acceptance of the goods. Thank you.',
    bn: 'প্রিয় Nordic Leather টিম, এলসি 0123/26-এর অধীনে উৎপাদন শুরুর আগে অনুগ্রহ করে Example Bank AG-কে এলসি সংশোধন করতে বলবেন: (১) সর্বশেষ শিপমেন্টের তারিখ (44C) ৩১ মার্চ ২০২৬ আর মেয়াদ (31D) ২০ এপ্রিল ২০২৬ পর্যন্ত বাড়ানো; (২) ট্রান্সশিপমেন্টের অনুমতি (43T); (৩) 47A-র যে শর্তে বলা আছে আপনারা পণ্য গ্রহণ করলে তবেই পেমেন্ট, সেটা বাদ দেওয়া। ধন্যবাদ।',
  },
}

export const documents = [
  {
    id: 'invoice', issuer: 'Karnaphuli Leather Ltd · Chattogram, Bangladesh', en: 'Commercial invoice', bn: 'কমার্শিয়াল ইনভয়েস', file: 'INV-2026-0311.pdf',
    rows: [
      ['Invoice no.', 'INV-2026-0311'],
      ['LC no.', '0123/26'],
      ['Goods', "Ladies' leather handbags"],
      ['Quantity', '1,916 pcs'],
      ['Amount', 'USD 95,800.00'],
      ['Signed', 'Yes'],
    ],
  },
  {
    id: 'boe', issuer: 'Karnaphuli Leather Ltd · Chattogram, Bangladesh', en: 'Bill of exchange', bn: 'বিল অব এক্সচেঞ্জ', file: 'BOE-0311.pdf',
    rows: [
      ['Drawn under', 'LC 0123/26'],
      ['Drawee', 'Example Bank AG, Hamburg'],
      ['Tenor', 'At sight'],
      ['Amount', 'USD 98,500.00'],
      ['Signed', 'Yes'],
    ],
  },
  {
    id: 'pl', issuer: 'Karnaphuli Leather Ltd · Chattogram, Bangladesh', en: 'Packing list', bn: 'প্যাকিং লিস্ট', file: 'PL-0311.pdf',
    rows: [
      ['LC no.', '0123/26'],
      ['Goods', 'Ladies Leather Handbags'],
      ['Cartons', '479'],
      ['Quantity', '1,916 pcs'],
      ['Gross weight', '2,350 kg'],
    ],
  },
  {
    id: 'bl', issuer: 'Bay Ocean Lines (carrier) · sample', en: 'Bill of Lading', bn: 'বিল অব লেডিং', file: 'BL-CTG-HAM-7781.pdf',
    rows: [
      ['B/L no.', 'CTGHAM7781'],
      ['Port of loading', 'Chattogram, Bangladesh'],
      ['Port of discharge', 'Hamburg, Germany'],
      ['Shipped on board', '18 Mar 2026'],
      ['Gross weight', '2,450 kg'],
      ['Clean', 'Yes'],
    ],
  },
  {
    id: 'coo', issuer: 'Chattogram Chamber of Commerce · sample', en: 'Certificate of origin', bn: 'সার্টিফিকেট অব অরিজিন', file: 'COO-0311.pdf',
    rows: [
      ['Issued by', 'Chattogram Chamber of Commerce'],
      ['Country of origin', 'Bangladesh'],
      ['Goods', "Ladies' leather handbags"],
      ['Signature and seal', 'Missing'],
    ],
  },
]

// severity: red = discrepancy, amber = needs human review, green = passed
export const findings = [
  {
    id: 'amount', to: { en: "Your export documentation team", bn: "আপনার রপ্তানি ডকুমেন্টেশন টিম" },
    msg: {
      en: "LC 0123/26: please reissue the bill of exchange for USD 95,800.00 to match commercial invoice INV-2026-0311. It currently shows USD 98,500.00, and the LC asks for a draft for the invoice value (field 46A).",
      bn: "এলসি 0123/26: কমার্শিয়াল ইনভয়েস INV-2026-0311-এর সাথে মিলিয়ে বিল অব এক্সচেঞ্জ USD 95,800.00-তে নতুন করে তৈরি করুন। এখন এতে লেখা USD 98,500.00, অথচ এলসি ইনভয়েস মূল্যের ড্রাফট চেয়েছে (ফিল্ড 46A)।",
    },
    severity: 'red', doc: 'boe', row: 'Amount',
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
    id: 'late', to: { en: "The buyer (Nordic Leather GmbH)", bn: "বায়ার (Nordic Leather GmbH)" },
    msg: {
      en: "Dear Nordic Leather team, regarding LC 0123/26: the goods were shipped on board on 18 Mar 2026, after the latest shipment date of 15 Mar 2026 (field 44C). Could you please ask Example Bank AG to amend the LC and extend the latest shipment date to 20 Mar 2026? Thank you.",
      bn: "প্রিয় Nordic Leather টিম, এলসি 0123/26 প্রসঙ্গে: পণ্য জাহাজে উঠেছে ১৮ মার্চ ২০২৬, যা সর্বশেষ শিপমেন্টের তারিখ ১৫ মার্চ ২০২৬-এর পরে (ফিল্ড 44C)। অনুগ্রহ করে Example Bank AG-কে এলসি সংশোধন করে সর্বশেষ শিপমেন্টের তারিখ ২০ মার্চ ২০২৬ পর্যন্ত বাড়াতে বলবেন? ধন্যবাদ।",
    },
    severity: 'red', doc: 'bl', row: 'Shipped on board',
    title: { en: 'Late shipment', bn: 'দেরিতে শিপমেন্ট' },
    detail: {
      en: 'B/L on-board date 18 Mar 2026 is after the latest shipment date 15 Mar 2026 (field 44C)',
      bn: 'বিল অব লেডিংয়ের অন-বোর্ড তারিখ ১৮ মার্চ ২০২৬, যা সর্বশেষ শিপমেন্টের তারিখ ১৫ মার্চ ২০২৬-এর পরে (ফিল্ড 44C)',
    },
    rule: {
      en: 'The on-board notation date on the B/L is the date of shipment (UCP 600 Art. 20(a)(ii)). It must not be later than the latest shipment date in field 44C.',
      bn: 'বিল অব লেডিংয়ের অন-বোর্ড তারিখই শিপমেন্টের তারিখ (UCP 600 Art. 20(a)(ii))। এটা ফিল্ড 44C-র সর্বশেষ শিপমেন্টের তারিখের পরে হতে পারবে না।',
    },
    fix: {
      en: 'This cannot be fixed by editing documents. Ask the buyer for an LC amendment before presenting, or for a waiver of the discrepancy (UCP 600 Art. 16(b)).',
      bn: 'কাগজ সংশোধন করে এটা ঠিক হবে না। জমা দেওয়ার আগে বায়ারের কাছে এলসি সংশোধন চান, অথবা ডিসক্রেপেন্সি মওকুফ চান (UCP 600 Art. 16(b))।',
    },
    resolved: { en: 'LC amended: latest shipment date extended to 20 Mar 2026', bn: 'এলসি সংশোধিত: সর্বশেষ শিপমেন্টের তারিখ ২০ মার্চ ২০২৬ পর্যন্ত বাড়ানো হয়েছে' },
  },
  {
    id: 'weight', to: { en: "Your freight forwarder", bn: "আপনার ফ্রেইট ফরোয়ার্ডার" },
    msg: {
      en: "Hello, for B/L CTGHAM7781 under LC 0123/26: the B/L shows a gross weight of 2,450 kg, but our packing list shows 2,350 kg. Please confirm the actual gross weight today so we can correct the documents before presenting them to the bank. Thank you.",
      bn: "শুভেচ্ছা, এলসি 0123/26-এর B/L CTGHAM7781-এ গ্রস ওজন ২,৪৫০ কেজি, কিন্তু আমাদের প্যাকিং লিস্টে ২,৩৫০ কেজি। ব্যাংকে জমা দেওয়ার আগে কাগজ ঠিক করতে আজই আসল গ্রস ওজন নিশ্চিত করবেন? ধন্যবাদ।",
    },
    severity: 'red', doc: 'pl', row: 'Gross weight',
    title: { en: 'Weight conflict', bn: 'ওজনের অমিল' },
    detail: {
      en: 'Packing list 2,350 kg vs Bill of Lading 2,450 kg',
      bn: 'প্যাকিং লিস্টে ২,৩৫০ কেজি, কিন্তু বিল অব লেডিংয়ে ২,৪৫০ কেজি',
    },
    rule: {
      en: 'Data in one document must not conflict with another (UCP 600 Art. 14(d)).',
      bn: 'এক কাগজের তথ্য আরেক কাগজের সাথে সাংঘর্ষিক হতে পারবে না (UCP 600 Art. 14(d))।',
    },
    fix: {
      en: 'Confirm the actual gross weight with your freight forwarder, then correct the packing list or the B/L.',
      bn: 'ফ্রেইট ফরোয়ার্ডারের কাছ থেকে আসল গ্রস ওজন নিশ্চিত করে প্যাকিং লিস্ট বা বিল অব লেডিং ঠিক করুন।',
    },
    resolved: { en: 'Packing list corrected to 2,450 kg', bn: 'প্যাকিং লিস্ট ২,৪৫০ কেজিতে সংশোধিত' },
  },
  {
    id: 'sign', to: { en: "Chattogram Chamber of Commerce", bn: "চট্টগ্রাম চেম্বার অব কমার্স" },
    msg: {
      en: "Dear Sir/Madam, the certificate of origin COO-0311 for our shipment under LC 0123/26 does not yet carry the chamber's signature and seal, which the LC requires. Could you please sign and seal it? Thank you.",
      bn: "জনাব, এলসি 0123/26-এর অধীনে আমাদের শিপমেন্টের সার্টিফিকেট অব অরিজিন COO-0311-এ এখনো চেম্বারের স্বাক্ষর ও সিল নেই, যা এলসি-তে চাওয়া হয়েছে। অনুগ্রহ করে স্বাক্ষর ও সিল দেবেন? ধন্যবাদ।",
    },
    severity: 'red', doc: 'coo', row: 'Signature and seal',
    title: { en: 'Missing signature', bn: 'স্বাক্ষর নেই' },
    detail: {
      en: 'Certificate of origin is not signed as the LC requires (field 46A)',
      bn: 'এলসি-র শর্ত অনুযায়ী সার্টিফিকেট অব অরিজিনে স্বাক্ষর নেই (ফিল্ড 46A)',
    },
    rule: {
      en: 'A complying presentation must meet the terms of the LC (UCP 600 Art. 2 and 14(a)). Field 46A asks for a certificate of origin signed by the chamber of commerce.',
      bn: 'সঠিক প্রেজেন্টেশনে এলসি-র শর্ত মানতে হবে (UCP 600 Art. 2 ও 14(a))। ফিল্ড 46A চেম্বার অব কমার্সের স্বাক্ষরিত সার্টিফিকেট অব অরিজিন চেয়েছে।',
    },
    fix: {
      en: 'Have the certificate signed and sealed by the chamber of commerce.',
      bn: 'চেম্বার অব কমার্স থেকে সার্টিফিকেটে স্বাক্ষর ও সিল নিন।',
    },
    resolved: { en: 'Signed and sealed certificate uploaded', bn: 'স্বাক্ষর ও সিলসহ সার্টিফিকেট আপলোড হয়েছে' },
  },
  {
    id: 'desc', to: { en: "Your trade-documents reviewer", bn: "আপনার ডকুমেন্ট যাচাইকারী" },
    msg: {
      en: "Please review LC 0123/26: the packing list says \"Ladies Leather Handbags\" and the LC says \"Ladies' leather handbags\". Nirbhul rates this as likely acceptable under UCP 600 Art. 14(e). Please confirm before we present.",
      bn: "এলসি 0123/26 যাচাই করুন: প্যাকিং লিস্টে \"Ladies Leather Handbags\", আর এলসি-তে \"Ladies' leather handbags\"। নির্ভুলের মতে UCP 600 Art. 14(e) অনুযায়ী এটা সম্ভবত গ্রহণযোগ্য। জমা দেওয়ার আগে নিশ্চিত করুন।",
    },
    severity: 'amber', doc: 'pl', row: 'Goods',
    title: { en: 'Please review', bn: 'যাচাই করুন' },
    detail: {
      en: `Packing list says "Ladies Leather Handbags"; the LC says "Ladies' leather handbags"`,
      bn: `প্যাকিং লিস্টে "Ladies Leather Handbags", কিন্তু এলসি-তে "Ladies' leather handbags"`,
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
