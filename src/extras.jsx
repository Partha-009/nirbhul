import React, { useEffect, useState } from 'react'

// Frontend-only extras for the Round 1 prototype. Sample data and simple
// arithmetic in the browser only: no server, no database, no AI.

const X = {
  en: {
    // timeline
    tlTitle: 'What this saves',
    tlWithout: 'Without Nirbhul',
    tlWith: 'With Nirbhul',
    tlA: ['Day 0 · Set submitted to the bank', 'Up to 5 banking days · Discrepancy notice', 'Fix documents or wait for buyer waiver', 'Paid ~18 days late · ≈ ৳22,000 in fees and charges'],
    tlB: ['Before submission · Nirbhul check (about a minute)', 'Errors fixed in-house', 'Accepted on first presentation', 'Paid on time · no discrepancy fee'],
    tlSrc: 'Delay and cost from our bank and exporter interviews; 5 banking days per UCP 600 Art. 14(b).',
    // calculator
    calcTitle: 'Your savings calculator',
    calcSub: 'Change the numbers to match your business.',
    cShip: 'Shipments under LC per month',
    cDisc: 'Discrepancy notices per year',
    cFee: 'Fees and charges per discrepancy (৳)',
    cDays: 'Days of payment delay per discrepancy',
    cInv: 'Average invoice value (৳ lakh)',
    cRate: 'Your short-term loan rate (% per year)',
    cAvoid: 'Discrepancy costs avoided per year',
    cDaysSaved: 'Days of payment delay avoided per year',
    cPlan: 'Nirbhul cost per year',
    cNet: 'Net saving per year',
    cHow: (p) => `Assumes Nirbhul catches 9 in 10 discrepancies (our pilot goal). Cost of delay = invoice × loan rate × days. Cheapest plan: ${p}.`,
    planPPC: 'pay per check (৳1,000 a set)',
    planSME: 'SME plan (৳8,000 a month)',
    // glossary
    gloss: 'What this field means',
    // forwarder
    vExp: 'Exporter',
    vFwd: 'Forwarder',
    fTitle: 'Forwarder dashboard',
    fSub: 'One freight forwarder checks sets for many exporters (Forwarder plan, ৳25,000 a month).',
    fSets: 'Sets this week',
    fReady: 'Ready for bank',
    fFix: 'Need fixes',
    fSaved: 'Fees avoided (est.)',
    fCols: ['Exporter', 'LC', 'Bank deadline', 'Status', ''],
    fOpen: 'Open report',
    fNote: 'Sample data — fictional exporters for this prototype.',
    sRed: (n) => `${n} discrepancies`,
    sAmber: 'Needs review',
    sGreen: 'Ready',
    sWait: 'Waiting for B/L',
    days: (n) => `${n} days left`,
    // voice
    listen: '🔊 Listen',
    stop: '■ Stop',
  },
  bn: {
    tlTitle: 'কী বাঁচল',
    tlWithout: 'নির্ভুল ছাড়া',
    tlWith: 'নির্ভুলসহ',
    tlA: ['দিন ০ · ব্যাংকে কাগজ জমা', 'সর্বোচ্চ ৫ ব্যাংকিং দিন · ডিসক্রেপেন্সি নোটিশ', 'কাগজ সংশোধন বা বায়ারের মওকুফের অপেক্ষা', 'প্রায় ১৮ দিন দেরিতে পেমেন্ট · প্রায় ৳২২,০০০ ফি ও চার্জ'],
    tlB: ['জমার আগে · নির্ভুল যাচাই (প্রায় এক মিনিট)', 'নিজেরাই ভুল সংশোধন', 'প্রথমবারেই গৃহীত', 'সময়মতো পেমেন্ট · কোনো ডিসক্রেপেন্সি ফি নেই'],
    tlSrc: 'দেরি ও খরচ আমাদের ব্যাংক ও রপ্তানিকারকের সাক্ষাৎকার থেকে; ৫ ব্যাংকিং দিন UCP 600 Art. 14(b) অনুযায়ী।',
    calcTitle: 'আপনার সাশ্রয়ের হিসাব',
    calcSub: 'আপনার ব্যবসার সাথে মিলিয়ে সংখ্যাগুলো বদলান।',
    cShip: 'মাসে এলসি-র অধীনে শিপমেন্ট',
    cDisc: 'বছরে ডিসক্রেপেন্সি নোটিশ',
    cFee: 'প্রতি ডিসক্রেপেন্সিতে ফি ও চার্জ (৳)',
    cDays: 'প্রতি ডিসক্রেপেন্সিতে পেমেন্ট দেরি (দিন)',
    cInv: 'গড় ইনভয়েস মূল্য (৳ লাখ)',
    cRate: 'আপনার স্বল্পমেয়াদি ঋণের সুদ (% বছরে)',
    cAvoid: 'বছরে ডিসক্রেপেন্সির খরচ বাঁচবে',
    cDaysSaved: 'বছরে পেমেন্ট দেরি কমবে (দিন)',
    cPlan: 'বছরে নির্ভুলের খরচ',
    cNet: 'বছরে নিট সাশ্রয়',
    cHow: (p) => `ধরে নেওয়া হয়েছে নির্ভুল ১০টার মধ্যে ৯টা ডিসক্রেপেন্সি ধরবে (আমাদের পাইলটের লক্ষ্য)। দেরির খরচ = ইনভয়েস × সুদের হার × দিন। সবচেয়ে সস্তা প্ল্যান: ${p}।`,
    planPPC: 'প্রতি যাচাই (প্রতি সেট ৳১,০০০)',
    planSME: 'SME প্ল্যান (মাসে ৳৮,০০০)',
    gloss: 'এই ফিল্ডের মানে',
    vExp: 'রপ্তানিকারক',
    vFwd: 'ফরোয়ার্ডার',
    fTitle: 'ফরোয়ার্ডারের ড্যাশবোর্ড',
    fSub: 'একজন ফ্রেইট ফরোয়ার্ডার অনেক রপ্তানিকারকের সেট যাচাই করেন (Forwarder প্ল্যান, মাসে ৳২৫,০০০)।',
    fSets: 'এই সপ্তাহের সেট',
    fReady: 'ব্যাংকের জন্য প্রস্তুত',
    fFix: 'সংশোধন দরকার',
    fSaved: 'বাঁচানো ফি (আনুমানিক)',
    fCols: ['রপ্তানিকারক', 'এলসি', 'ব্যাংকে জমার সময়', 'অবস্থা', ''],
    fOpen: 'রিপোর্ট খুলুন',
    fNote: 'নমুনা তথ্য — এই প্রোটোটাইপের কাল্পনিক রপ্তানিকারক।',
    sRed: (n) => `${n}টা অমিল`,
    sAmber: 'যাচাই দরকার',
    sGreen: 'প্রস্তুত',
    sWait: 'B/L-এর অপেক্ষায়',
    days: (n) => `আর ${n} দিন`,
    listen: '🔊 শুনুন',
    stop: '■ থামান',
  },
}

const BN_DIGITS = '০১২৩৪৫৬৭৮৯'
const bnNum = (s) => String(s).replace(/[0-9]/g, (d) => BN_DIGITS[d])
const fmt = (n, lang) => {
  const s = Math.round(n).toLocaleString('en-IN')
  return lang === 'bn' ? bnNum(s) : s
}

// ---------- 3. Field-code glossary ----------
const GLOSSARY = {
  '31C': { en: 'Date the LC was issued.', bn: 'যে তারিখে এলসি ইস্যু হয়েছে।' },
  '31D': { en: 'Last date (and place) to present documents. After this the LC is dead.', bn: 'কাগজ জমার শেষ তারিখ ও স্থান। এরপর এলসি-র মেয়াদ শেষ।' },
  '32B': { en: 'Currency and maximum amount the bank will pay.', bn: 'মুদ্রা আর ব্যাংক সর্বোচ্চ কত টাকা দেবে।' },
  '39A': { en: 'How far the amount may go above or below, in percent.', bn: 'অঙ্ক কত শতাংশ কম-বেশি হতে পারবে।' },
  '43T': { en: 'Whether goods may change ship on the way.', bn: 'পথে জাহাজ বদলানো যাবে কিনা।' },
  '44C': { en: 'Latest date the goods must be shipped on board.', bn: 'সর্বশেষ যে তারিখের মধ্যে পণ্য জাহাজে তুলতেই হবে।' },
  '44E': { en: 'Port where the goods must be loaded.', bn: 'যে বন্দরে পণ্য জাহাজে তুলতে হবে।' },
  '44F': { en: 'Port where the goods must be unloaded.', bn: 'যে বন্দরে পণ্য নামাতে হবে।' },
  '45A': { en: 'Description of the goods. The invoice must match it.', bn: 'পণ্যের বর্ণনা। ইনভয়েসে এর সাথে মিল থাকতে হবে।' },
  '46A': { en: 'The documents you must present to get paid.', bn: 'টাকা পেতে যে কাগজগুলো জমা দিতে হবে।' },
  '47A': { en: 'Extra conditions. Read these carefully: many risks hide here.', bn: 'অতিরিক্ত শর্ত। মন দিয়ে পড়ুন — অনেক ঝুঁকি এখানেই থাকে।' },
  '48': { en: 'Days after shipment you have to present the documents.', bn: 'শিপমেন্টের পর কত দিনের মধ্যে কাগজ জমা দিতে হবে।' },
}

export function Code({ code, lang }) {
  const g = GLOSSARY[code]
  const [open, setOpen] = useState(false)
  if (!g) return <span className="code">{code}</span>
  return (
    <span
      className={`code gl ${open ? 'open' : ''}`}
      tabIndex={0}
      role="button"
      aria-label={`${code}: ${g[lang]}`}
      onClick={(e) => { e.stopPropagation(); setOpen(!open) }}
      onBlur={() => setOpen(false)}
    >
      {code}
      <span className="gl-tip" role="tooltip">
        <b>{code}</b> · {X[lang].gloss}<br />{g[lang]}
      </span>
    </span>
  )
}

// ---------- 2. Before / after timeline ----------
export function Timeline({ lang }) {
  const x = X[lang]
  return (
    <div className="tl">
      <h3>{x.tlTitle}</h3>
      <div className="tl-row bad">
        <div className="tl-label">✕ {x.tlWithout}</div>
        <ol>{x.tlA.map((s, i) => <li key={i}>{s}</li>)}</ol>
      </div>
      <div className="tl-row good">
        <div className="tl-label">✓ {x.tlWith}</div>
        <ol>{x.tlB.map((s, i) => <li key={i}>{s}</li>)}</ol>
      </div>
      <div className="mini">{x.tlSrc}</div>
    </div>
  )
}

// ---------- 1. Savings calculator ----------
export function Calculator({ lang }) {
  const x = X[lang]
  // Defaults from our exporter interview: 8–10 shipments a month, 4–5 notices a
  // year, ~৳22,000 fees and charges, 18 days late, invoices US$25–40k.
  const [v, setV] = useState({ ship: 9, disc: 5, fee: 22000, days: 18, inv: 36, rate: 12 })
  const set = (k) => (e) => setV({ ...v, [k]: Math.max(0, Number(e.target.value) || 0) })
  const caught = 0.9 * v.disc
  const delayCost = v.inv * 100000 * (v.rate / 100) * (v.days / 365)
  const avoided = caught * (v.fee + delayCost)
  const daysSaved = caught * v.days
  const ppc = v.ship * 12 * 1000
  const sme = v.ship <= 20 ? 8000 * 12 : Infinity
  const plan = Math.min(ppc, sme)
  const planName = plan === ppc ? x.planPPC : x.planSME
  const net = avoided - plan
  const fields = [['ship', x.cShip], ['disc', x.cDisc], ['fee', x.cFee], ['days', x.cDays], ['inv', x.cInv], ['rate', x.cRate]]
  return (
    <div className="calc">
      <h3>{x.calcTitle}</h3>
      <div className="mini">{x.calcSub}</div>
      <div className="calc-grid">
        <div className="calc-in">
          {fields.map(([k, label]) => (
            <label key={k}>
              <span>{label}</span>
              <input type="number" min="0" value={v[k]} onChange={set(k)} />
            </label>
          ))}
        </div>
        <div className="calc-out">
          <div><span>{x.cAvoid}</span><b>৳{fmt(avoided, lang)}</b></div>
          <div><span>{x.cDaysSaved}</span><b>{fmt(daysSaved, lang)}</b></div>
          <div><span>{x.cPlan}</span><b>৳{fmt(plan, lang)}</b></div>
          <div className={`net ${net >= 0 ? 'pos' : 'neg'}`}><span>{x.cNet}</span><b>{net < 0 ? '−' : ''}৳{fmt(Math.abs(net), lang)}</b></div>
        </div>
      </div>
      <div className="mini">{x.cHow(planName)}</div>
    </div>
  )
}

// ---------- 4. Forwarder dashboard ----------
const CLIENTS = [
  { name: 'Karnaphuli Leather Ltd', lc: '0123/26', days: 9, status: 'red', n: 4, open: true },
  { name: 'Halda Footwear (sample)', lc: '0456/26', days: 14, status: 'green' },
  { name: 'Sangu Jute Products (sample)', lc: '0789/26', days: 6, status: 'amber' },
  { name: 'Matamuhuri Ceramics (sample)', lc: '1012/26', days: 3, status: 'red', n: 2 },
  { name: 'Rangadia Frozen Foods (sample)', lc: '1145/26', days: 17, status: 'green' },
  { name: 'Bakkhali Home Textiles (sample)', lc: '1201/26', days: 19, status: 'wait' },
]
const ST = { red: '#c0392b', amber: '#b07e00', green: '#2e8b57', wait: '#5b6a80' }

export function ForwarderDash({ lang, onOpen }) {
  const x = X[lang]
  const ready = CLIENTS.filter((c) => c.status === 'green').length
  const fix = CLIENTS.filter((c) => c.status === 'red' || c.status === 'amber').length
  const label = (c) => c.status === 'red' ? x.sRed(lang === 'bn' ? bnNum(c.n) : c.n) : c.status === 'amber' ? x.sAmber : c.status === 'green' ? x.sGreen : x.sWait
  return (
    <section className="card fwd">
      <h2>{x.fTitle}</h2>
      <p className="sub">{x.fSub}</p>
      <div className="fwd-kpis">
        <div><b>{lang === 'bn' ? bnNum(CLIENTS.length) : CLIENTS.length}</b><span>{x.fSets}</span></div>
        <div><b style={{ color: ST.green }}>{lang === 'bn' ? bnNum(ready) : ready}</b><span>{x.fReady}</span></div>
        <div><b style={{ color: ST.red }}>{lang === 'bn' ? bnNum(fix) : fix}</b><span>{x.fFix}</span></div>
        <div><b>৳{fmt(3 * 22000, lang)}</b><span>{x.fSaved}</span></div>
      </div>
      <div className="fwd-table">
        <table>
          <thead><tr>{x.fCols.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
          <tbody>
            {CLIENTS.map((c) => (
              <tr key={c.lc}>
                <td>{c.name}</td>
                <td>{c.lc}</td>
                <td className={c.days <= 5 ? 'urgent' : ''}>{x.days(lang === 'bn' ? bnNum(c.days) : c.days)}</td>
                <td><span className="pill" style={{ color: ST[c.status], borderColor: ST[c.status] }}>{label(c)}</span></td>
                <td>{c.open && <button className="primary sm" onClick={onOpen}>{x.fOpen} →</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mini">{x.fNote}</div>
    </section>
  )
}

export function ViewSwitch({ lang, view, setView }) {
  const x = X[lang]
  return (
    <div className="lang view" role="group" aria-label="View">
      <button className={view === 'exporter' ? 'on' : ''} onClick={() => setView('exporter')}>{x.vExp}</button>
      <button className={view === 'forwarder' ? 'on' : ''} onClick={() => setView('forwarder')}>{x.vFwd}</button>
    </div>
  )
}

// ---------- 5. Listen (browser text-to-speech, shown only if a voice exists) ----------
export function Listen({ text, lang }) {
  const [voice, setVoice] = useState(null)
  const [speaking, setSpeaking] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return undefined
    const pickVoice = () => {
      const want = lang === 'bn' ? 'bn' : 'en'
      const vs = window.speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith(want))
      setVoice(vs[0] || null)
    }
    pickVoice()
    window.speechSynthesis.addEventListener('voiceschanged', pickVoice)
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', pickVoice)
      window.speechSynthesis.cancel()
    }
  }, [lang])
  useEffect(() => () => { if (window.speechSynthesis) window.speechSynthesis.cancel(); setSpeaking(false) }, [text])
  if (!voice) return null
  const toggle = () => {
    const s = window.speechSynthesis
    if (speaking) { s.cancel(); setSpeaking(false); return }
    const u = new SpeechSynthesisUtterance(text)
    u.voice = voice
    u.lang = voice.lang
    u.rate = 0.95
    u.onend = () => setSpeaking(false)
    u.onerror = () => setSpeaking(false)
    s.cancel()
    s.speak(u)
    setSpeaking(true)
  }
  return <button className="link listen" onClick={toggle}>{speaking ? X[lang].stop : X[lang].listen}</button>
}
