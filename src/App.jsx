import React, { useRef, useState } from 'react'
import { lc, documents, findings, savings, vetting } from './data.js'
import { Code, Timeline, Calculator, ForwarderDash, ViewSwitch, Listen } from './extras.jsx'

const T = {
  en: {
    tagline: 'AI that checks export LC documents before the bank does',
    proto: 'Prototype · sample data only',
    steps: ['Upload LC', 'Upload documents', 'Get the report', 'Ready for bank'],
    s1title: 'Upload your Letter of Credit',
    s1sub: 'PDF or SWIFT MT700 text. Nirbhul turns it into a checklist.',
    drop: 'Drop the LC here, or',
    loadLc: 'Load sample LC',
    dropNote: 'Round 1 prototype: real uploads are switched off. Use the sample LC.',
    lcRead: 'LC read successfully',
    issuing: 'Issuing bank',
    vetTitle: 'LC risk check (preview)',
    vetSub: 'Run the day the LC arrives — before production — so risky terms can be amended in time.',
    vetCount: (n) => `${n} terms to fix before you start`,
    vetAsk: 'Amendment to ask for',
    vetDraft: 'Draft amendment request to the buyer',
    vetHide: 'Hide draft',
    vetNote: 'Sample result for this LC — in the full product the engine reads your real LC.',
    swiftTitle: 'Fake-LC check (preview)',
    swiftLabel: 'Issuing bank SWIFT code',
    swiftOk: 'Valid SWIFT format · country code matches the issuing bank',
    swiftBadFmt: 'Not a valid SWIFT format (8 or 11 characters: bank, country, location, branch). Confirm with your bank before shipping.',
    swiftBadCountry: 'Country code does not match the issuing bank. Confirm with your bank before shipping.',
    swiftTry: 'Try a suspicious code',
    swiftReset: 'Reset',
    swiftNote: 'Live check against the SWIFT registry is on our roadmap.',
    saveTitle: 'Caught before submission',
    saveBody: (t, d) => `A discrepancy like these cost one exporter we interviewed about ৳${t} in fees and charges and ${d} days of payment delay.`,
    saveSrc: 'Based on one real case from our exporter interview',
    readySave: (t, d) => `Estimated saving: about ৳${t} and ${d} days of delay (based on one real case)`,
    paperHint: 'The box shows where Nirbhul found it on the page',
    showFields: 'Show extracted fields',
    showPaper: 'Show document',
    msgTitle: 'Draft correction message',
    msgTo: 'To',
    msgNote: 'Sample text — in the full product the AI drafts this from the finding.',
    copy: 'Copy',
    copied: 'Copied ✓',
    whatsapp: 'Share on WhatsApp',
    print: 'Print / save as PDF',
    printTitle: 'Nirbhul discrepancy report',
    applicant: 'Applicant (buyer)',
    beneficiary: 'Beneficiary (exporter)',
    keyTerms: 'Key terms',
    required: 'Documents required (field 46A)',
    next: 'Continue',
    back: 'Back',
    s2title: 'Upload the shipping documents',
    s2sub: 'Scans or phone photos are fine.',
    loadDocs: 'Load sample documents',
    uploaded: 'Uploaded',
    waiting: 'Waiting',
    runCheck: 'Run check',
    checking: 'Checking against the LC and UCP 600…',
    s3title: 'Discrepancy report',
    s3sub: 'LC 0123/26 · 5 documents checked',
    red: 'Discrepancies',
    amber: 'Needs review',
    green: 'Passed',
    evidence: 'Evidence',
    rule: 'Rule',
    fix: 'Suggested fix',
    applyFix: 'Apply sample corrections and re-check',
    s4title: 'Ready to submit to the bank',
    s4sub: 'All checks passed after corrections.',
    restart: 'Start a new check',
    note: 'Nirbhul aims to reduce refusals. Your bank makes the final decision.',
    footer: 'Aethermind 2026 · Team Bracu Phoenix · Prototype for Round 1 — no real documents are processed · Logo made with AI (Claude)',
  },
  bn: {
    tagline: 'ব্যাংকের আগেই রপ্তানি এলসি-র কাগজ যাচাই করে যে AI',
    proto: 'প্রোটোটাইপ · শুধু নমুনা তথ্য',
    steps: ['এলসি আপলোড', 'কাগজ আপলোড', 'রিপোর্ট', 'ব্যাংকের জন্য প্রস্তুত'],
    s1title: 'আপনার লেটার অব ক্রেডিট আপলোড করুন',
    s1sub: 'PDF বা SWIFT MT700 টেক্সট। নির্ভুল এটাকে একটা চেকলিস্টে রূপ দেয়।',
    drop: 'এলসি এখানে দিন, অথবা',
    loadLc: 'নমুনা এলসি লোড করুন',
    dropNote: 'রাউন্ড ১-এর প্রোটোটাইপ: আসল ফাইল আপলোড বন্ধ। নমুনা এলসি ব্যবহার করুন।',
    lcRead: 'এলসি পড়া হয়েছে',
    issuing: 'ইস্যুকারী ব্যাংক',
    vetTitle: 'এলসি ঝুঁকি যাচাই (প্রিভিউ)',
    vetSub: 'এলসি হাতে পাওয়ার দিনেই, উৎপাদনের আগে — যাতে ঝুঁকিপূর্ণ শর্ত সময়মতো সংশোধন করানো যায়।',
    vetCount: (n) => `শুরুর আগে ${'০১২৩৪৫৬৭৮৯'[n] || n}টা শর্ত ঠিক করানো দরকার`,
    vetAsk: 'যে সংশোধন চাইবেন',
    vetDraft: 'বায়ারকে সংশোধনের অনুরোধের খসড়া',
    vetHide: 'খসড়া লুকান',
    vetNote: 'এই এলসি-র নমুনা ফল — পূর্ণ প্রোডাক্টে engine আপনার আসল এলসি পড়বে।',
    swiftTitle: 'ভুয়া এলসি যাচাই (প্রিভিউ)',
    swiftLabel: 'ইস্যুকারী ব্যাংকের SWIFT কোড',
    swiftOk: 'SWIFT ফরম্যাট সঠিক · দেশের কোড ইস্যুকারী ব্যাংকের সাথে মেলে',
    swiftBadFmt: 'সঠিক SWIFT ফরম্যাট নয় (৮ বা ১১ অক্ষর: ব্যাংক, দেশ, স্থান, শাখা)। শিপমেন্টের আগে আপনার ব্যাংকের সাথে নিশ্চিত হোন।',
    swiftBadCountry: 'দেশের কোড ইস্যুকারী ব্যাংকের সাথে মেলে না। শিপমেন্টের আগে আপনার ব্যাংকের সাথে নিশ্চিত হোন।',
    swiftTry: 'সন্দেহজনক কোড দিয়ে দেখুন',
    swiftReset: 'আগের মতো',
    swiftNote: 'SWIFT রেজিস্ট্রির সাথে সরাসরি যাচাই আমাদের রোডম্যাপে আছে।',
    saveTitle: 'জমা দেওয়ার আগেই ধরা পড়েছে',
    saveBody: () => 'আমাদের সাক্ষাৎকার নেওয়া এক রপ্তানিকারকের এমন একটি ডিসক্রেপেন্সিতে ফি ও চার্জ মিলিয়ে প্রায় ৳২২,০০০ আর ১৮ দিনের পেমেন্ট দেরি হয়েছিল।',
    saveSrc: 'রপ্তানিকারকের সাক্ষাৎকারের একটি বাস্তব ঘটনা থেকে',
    readySave: () => 'আনুমানিক সাশ্রয়: প্রায় ৳২২,০০০ আর ১৮ দিনের দেরি (একটি বাস্তব ঘটনার ভিত্তিতে)',
    paperHint: 'বক্সটা দেখাচ্ছে কাগজের কোথায় নির্ভুল ভুলটা পেয়েছে',
    showFields: 'বের করা তথ্য দেখুন',
    showPaper: 'কাগজ দেখুন',
    msgTitle: 'সংশোধনের মেসেজের খসড়া',
    msgTo: 'প্রাপক',
    msgNote: 'নমুনা লেখা — পূর্ণ প্রোডাক্টে AI ফাইন্ডিং থেকে এটা লিখবে।',
    copy: 'কপি',
    copied: 'কপি হয়েছে ✓',
    whatsapp: 'WhatsApp-এ পাঠান',
    print: 'প্রিন্ট / PDF হিসেবে সেভ',
    printTitle: 'নির্ভুল ডিসক্রেপেন্সি রিপোর্ট',
    applicant: 'আবেদনকারী (বায়ার)',
    beneficiary: 'বেনিফিশিয়ারি (রপ্তানিকারক)',
    keyTerms: 'মূল শর্তাবলি',
    required: 'যে কাগজ লাগবে (ফিল্ড 46A)',
    next: 'এগিয়ে যান',
    back: 'পেছনে',
    s2title: 'শিপিং ডকুমেন্ট আপলোড করুন',
    s2sub: 'স্ক্যান বা মোবাইলে তোলা ছবি — দুটোই চলবে।',
    loadDocs: 'নমুনা কাগজ লোড করুন',
    uploaded: 'আপলোড হয়েছে',
    waiting: 'অপেক্ষায়',
    runCheck: 'যাচাই শুরু করুন',
    checking: 'এলসি ও UCP 600-এর সাথে মেলানো হচ্ছে…',
    s3title: 'ডিসক্রেপেন্সি রিপোর্ট',
    s3sub: 'এলসি 0123/26 · ৫টি কাগজ যাচাই হয়েছে',
    red: 'অমিল',
    amber: 'যাচাই দরকার',
    green: 'পাস',
    evidence: 'প্রমাণ',
    rule: 'নিয়ম',
    fix: 'সমাধানের পরামর্শ',
    applyFix: 'নমুনা সংশোধন করে আবার যাচাই করুন',
    s4title: 'ব্যাংকে জমা দেওয়ার জন্য প্রস্তুত',
    s4sub: 'সংশোধনের পর সব যাচাই পাস করেছে।',
    restart: 'নতুন যাচাই শুরু করুন',
    note: 'নির্ভুল ফেরত আসার ঝুঁকি কমাতে সাহায্য করে। চূড়ান্ত সিদ্ধান্ত আপনার ব্যাংকের।',
    footer: 'Aethermind 2026 · Team Bracu Phoenix · রাউন্ড ১-এর প্রোটোটাইপ — কোনো আসল কাগজ প্রসেস হয় না · লোগো AI দিয়ে তৈরি (Claude)',
  },
}

const SEV = { red: 'var(--red)', amber: 'var(--amber)', green: 'var(--green)' }
const HEX = { red: '#c0392b', amber: '#b07e00', green: '#2e8b57' }
const TINT = { red: '#fdecea', amber: '#fff6dc', green: '#e8f5ee' }

function Stepper({ step, t }) {
  return (
    <ol className="stepper">
      {t.steps.map((s, i) => (
        <li key={s} className={i === step ? 'on' : i < step ? 'done' : ''}>
          <span className="num">{i < step ? '✓' : i + 1}</span>
          {s}
        </li>
      ))}
    </ol>
  )
}


const SWIFT_RE = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/
const ISSUING_COUNTRY = 'DE'
function checkSwift(code) {
  const c = code.trim().toUpperCase()
  if (!SWIFT_RE.test(c)) return 'fmt'
  if (c.slice(4, 6) !== ISSUING_COUNTRY) return 'country'
  return 'ok'
}

function SwiftCheck({ t }) {
  const [code, setCode] = useState('EXMPDEHH')
  const res = checkSwift(code)
  const ok = res === 'ok'
  return (
    <div className={`swift ${ok ? 'good' : 'bad'}`}>
      <div className="swift-head">
        <b>{t.swiftTitle}</b>
        <span className="swift-badge">{ok ? '✓' : '⚠'}</span>
      </div>
      <label className="mini">{t.swiftLabel}</label>
      <div className="swift-row">
        <input value={code} onChange={(e) => setCode(e.target.value)} maxLength={14} spellCheck={false} />
        {code === 'EXMPDEHH' ? (
          <button onClick={() => setCode('EXMPBDX9')}>{t.swiftTry}</button>
        ) : (
          <button onClick={() => setCode('EXMPDEHH')}>{t.swiftReset}</button>
        )}
      </div>
      <div className="swift-msg">{ok ? t.swiftOk : res === 'fmt' ? t.swiftBadFmt : t.swiftBadCountry}</div>
      <div className="mini">{t.swiftNote}</div>
    </div>
  )
}

const SIGN_ROWS = ['Signed', 'Signature and seal']

function PaperDoc({ doc, finding, lang }) {
  const color = HEX[finding.severity]
  const tint = TINT[finding.severity]
  const fields = doc.rows.filter(([k]) => !SIGN_ROWS.includes(k))
  const sign = doc.rows.find(([k]) => SIGN_ROWS.includes(k))
  const hlRow = finding.row
  const Tag = () => (
    <span className="pin" style={{ background: color }}>{lang === 'bn' ? finding.title.bn : finding.title.en}</span>
  )
  return (
    <div className="paper">
      <div className="paper-top">
        <div className="paper-issuer">{doc.issuer}</div>
        <div className="paper-file">{doc.file} · p.1</div>
      </div>
      <div className="paper-title">{doc.en.toUpperCase()}</div>
      <div className="paper-fields">
        {fields.map(([k, v]) => {
          const hl = k === hlRow
          return (
            <div key={k} className={`pf ${hl ? 'hl' : ''}`} style={hl ? { borderColor: color, background: tint } : undefined}>
              <span className="pl">{k}</span>
              <span className="pv">{v}</span>
              {hl && <Tag />}
            </div>
          )
        })}
      </div>
      <div className="paper-lines"><span /><span /><span /></div>
      {sign && (
        <div
          className={`paper-sign ${sign[0] === hlRow ? 'hl' : ''}`}
          style={sign[0] === hlRow ? { borderColor: color, background: tint } : undefined}
        >
          <span className="pl">{sign[0]}</span>
          {sign[1] === 'Yes' ? <span className="scribble">K. Rahman</span> : <span className="empty-sign" />}
          {sign[0] === hlRow && <Tag />}
        </div>
      )}
    </div>
  )
}

function MessageBox({ f, t, lang }) {
  const [copied, setCopied] = useState(false)
  const text = f.msg[lang]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (e) {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <div className="msgbox">
      <div className="lbl">{t.msgTitle}</div>
      <div className="mini"><b>{t.msgTo}:</b> {f.to[lang]}</div>
      <div className="msgtext">{text}</div>
      <div className="msgactions">
        <button onClick={copy}>{copied ? t.copied : t.copy}</button>
        <a className="wa" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
      </div>
      <div className="mini">{t.msgNote}</div>
    </div>
  )
}

function SaveCard({ t }) {
  return (
    <div className="savecard">
      <div className="save-ico">৳</div>
      <div>
        <b>{t.saveTitle}</b>
        <div>{t.saveBody(savings.taka, savings.days)}</div>
        <div className="mini">{t.saveSrc}</div>
      </div>
    </div>
  )
}

function PrintReport({ t, L }) {
  return (
    <div className="print-only">
      <h2>{t.printTitle} — LC {lc.number}</h2>
      <p>{lc.beneficiary} → {lc.applicant}</p>
      <table className="ptable">
        <thead><tr><th></th><th>Finding</th><th>Rule</th><th>Fix</th></tr></thead>
        <tbody>
          {findings.map((f) => (
            <tr key={f.id}>
              <td><span className="dot" style={{ background: SEV[f.severity] }} /></td>
              <td><b>{L(f.title)}</b><br />{L(f.detail)}</td>
              <td>{L(f.rule)}</td>
              <td>{L(f.fix)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function LcVetting({ t, lang }) {
  const [open, setOpen] = useState(false)
  const L = (o) => o[lang]
  const risky = vetting.items.filter((v) => v.severity !== 'green').length
  return (
    <div className="vet">
      <div className="vet-head">
        <div>
          <b>🛡 {t.vetTitle}</b>
          <div className="mini">{t.vetSub}</div>
        </div>
        <span className="vet-count">{t.vetCount(risky)}</span>
      </div>
      <div className="mini vet-profile">{L(vetting.profile)}</div>
      <ul className="vet-list">
        {vetting.items.map((v) => (
          <li key={v.field}>
            <span className="dot" style={{ background: SEV[v.severity] }} />
            <div>
              <div className="ftitle"><Code code={v.field} lang={lang} />{L(v.title)}</div>
              <div className="fdetail">{L(v.detail)}</div>
              {v.ask && <div className="vet-ask"><b>{t.vetAsk}:</b> {L(v.ask)}</div>}
              {v.link && <div className="vet-link">↳ {L(v.link)}</div>}
            </div>
          </li>
        ))}
      </ul>
      <button className="link" onClick={() => setOpen(!open)}>{open ? t.vetHide : t.vetDraft}</button>
      {open && <MessageBox key={'vet' + lang} f={vetting} t={t} lang={lang} />}
      <div className="mini">{t.vetNote}</div>
    </div>
  )
}

function DocPreview({ doc, highlight, lang }) {
  return (
    <div className="docprev">
      <div className="docprev-head">
        <span>{lang === 'bn' ? doc.bn : doc.en}</span>
        <span className="file">{doc.file}</span>
      </div>
      <table>
        <tbody>
          {doc.rows.map(([k, v]) => (
            <tr key={k} className={k === highlight ? 'hl' : ''}>
              <td>{k}</td>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState('en')
  const [step, setStep] = useState(0)
  const [lcLoaded, setLcLoaded] = useState(false)
  const [docsLoaded, setDocsLoaded] = useState(false)
  const [checking, setChecking] = useState(false)
  const [selected, setSelected] = useState('amount')
  const [paper, setPaper] = useState(true)
  const [view, setView] = useState('exporter')
  const openSample = () => {
    setView('exporter')
    setLcLoaded(true)
    setDocsLoaded(true)
    setSelected('amount')
    setStep(2)
  }
  const t = T[lang]
  const detailRef = useRef(null)
  const pick = (id) => {
    setSelected(id)
    if (window.innerWidth <= 820 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
  const L = (o) => o[lang]

  const counts = ['red', 'amber', 'green'].map((s) => findings.filter((f) => f.severity === s).length)
  const sel = findings.find((f) => f.id === selected)
  const selDoc = documents.find((d) => d.id === sel.doc)

  const runCheck = () => {
    setChecking(true)
    setTimeout(() => {
      setChecking(false)
      setStep(2)
    }, 1200)
  }

  const restart = () => {
    setStep(0)
    setLcLoaded(false)
    setDocsLoaded(false)
    setSelected('amount')
  }

  return (
    <div className={`app ${lang}`}>
      <header>
        <div className="brand">
          <svg className="mark" viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">
            <title>Logo made with AI (Claude)</title>
            <defs><linearGradient id="nbg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#13837A" /><stop offset="1" stopColor="#2FB5A6" /></linearGradient></defs>
            <rect width="64" height="64" rx="16" fill="#fff" />
            <path d="M16 48V16L38 44" fill="none" stroke="#0B2545" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M38 44L48 16" fill="none" stroke="url(#nbg)" strokeWidth="7" strokeLinecap="round" />
          </svg>
          <span className="logo">Nirbhul</span>
          <span className="logo-bn">নির্ভুল</span>
          <span className="tag">{t.tagline}</span>
        </div>
        <div className="right">
          <span className="proto">{t.proto}</span>
          <ViewSwitch lang={lang} view={view} setView={setView} />
          <div className="lang" role="group" aria-label="Language">
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'bn' ? 'on' : ''} onClick={() => setLang('bn')}>বাংলা</button>
          </div>
        </div>
      </header>

      {view === 'exporter' && <Stepper step={step} t={t} />}

      <main>
        {view === 'forwarder' && <ForwarderDash lang={lang} onOpen={openSample} />}
        {view === 'exporter' && <>
        {step === 0 && (
          <section className="card">
            <h2>{t.s1title}</h2>
            <p className="sub">{t.s1sub}</p>
            {!lcLoaded ? (
              <div className="drop">
                <div className="drop-icon">⇪</div>
                <p>{t.drop}</p>
                <button className="primary" onClick={() => setLcLoaded(true)}>{t.loadLc}</button>
                <p className="mini drop-note">{t.dropNote}</p>
              </div>
            ) : (
              <>
                <div className="ok-banner">✓ {t.lcRead} — LC {lc.number}</div>
                <div className="grid2">
                  <div>
                    <h3>{t.keyTerms}</h3>
                    <table className="kv">
                      <tbody>
                        <tr><td>{t.issuing}</td><td>{lc.issuingBank}</td></tr>
                        <tr><td>{t.applicant}</td><td>{lc.applicant}</td></tr>
                        <tr><td>{t.beneficiary}</td><td>{lc.beneficiary}</td></tr>
                        {lc.fields.map((f) => (
                          <tr key={f.code}><td><Code code={f.code} lang={lang} />{L(f)}</td><td>{f.value}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <h3>{t.required}</h3>
                    <ul className="checklist">
                      {lc.required.map((r) => <li key={r.id}>{L(r)}</li>)}
                    </ul>
                    <SwiftCheck t={t} />
                  </div>
                </div>
                <LcVetting t={t} lang={lang} />
                <div className="actions">
                  <button className="primary" onClick={() => setStep(1)}>{t.next} →</button>
                </div>
              </>
            )}
          </section>
        )}

        {step === 1 && (
          <section className="card">
            <h2>{t.s2title}</h2>
            <p className="sub">{t.s2sub}</p>
            <div className="doclist">
              {documents.map((d) => (
                <div key={d.id} className={`docitem ${docsLoaded ? 'up' : ''}`}>
                  <div>
                    <div className="dname">{L(d)}</div>
                    <div className="mini">{docsLoaded ? d.file : '—'}</div>
                  </div>
                  <span className={`status ${docsLoaded ? 'yes' : ''}`}>{docsLoaded ? `✓ ${t.uploaded}` : t.waiting}</span>
                </div>
              ))}
            </div>
            <div className="actions">
              <button onClick={() => setStep(0)}>← {t.back}</button>
              {!docsLoaded ? (
                <button className="primary" onClick={() => setDocsLoaded(true)}>{t.loadDocs}</button>
              ) : (
                <button className="primary" onClick={runCheck} disabled={checking}>
                  {checking ? t.checking : `${t.runCheck} →`}
                </button>
              )}
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="card">
            <div className="rephead">
              <div>
                <h2>{t.s3title}</h2>
                <p className="sub">{t.s3sub}</p>
              </div>
              <div className="counts">
                <div className="cnt" style={{ borderColor: SEV.red }}><b style={{ color: SEV.red }}>{counts[0]}</b>{t.red}</div>
                <div className="cnt" style={{ borderColor: SEV.amber }}><b style={{ color: SEV.amber }}>{counts[1]}</b>{t.amber}</div>
                <div className="cnt" style={{ borderColor: SEV.green }}><b style={{ color: SEV.green }}>{counts[2]}</b>{t.green}</div>
              </div>
            </div>
            <SaveCard t={t} />
            <div className="report">
              <ul className="findings">
                {findings.map((f) => (
                  <li key={f.id} className={f.id === selected ? 'sel' : ''} onClick={() => pick(f.id)}>
                    <span className="dot" style={{ background: SEV[f.severity] }} />
                    <div>
                      <div className="ftitle">{L(f.title)}</div>
                      <div className="fdetail">{L(f.detail)}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="detail" ref={detailRef}>
                <div className="dtitle-row"><div className="dtitle" style={{ color: SEV[sel.severity] }}>{L(sel.title)}</div><Listen key={sel.id + lang} lang={lang} text={`${L(sel.title)}. ${L(sel.detail)}. ${L(sel.fix)}`} /></div>
                <div className="lbl">{t.evidence}</div>
                {paper ? <PaperDoc doc={selDoc} finding={sel} lang={lang} /> : <DocPreview doc={selDoc} highlight={sel.row} lang={lang} />}
                <div className="evtools">
                  <span className="mini">{paper ? t.paperHint : ''}</span>
                  <button className="link" onClick={() => setPaper(!paper)}>{paper ? t.showFields : t.showPaper}</button>
                </div>
                <div className="lbl">{t.rule}</div>
                <p>{L(sel.rule)}</p>
                <div className="lbl">{t.fix}</div>
                <p>{L(sel.fix)}</p>
                {sel.msg && <MessageBox key={sel.id + lang} f={sel} t={t} lang={lang} />}
              </div>
            </div>
            <div className="actions">
              <button onClick={() => setStep(1)}>← {t.back}</button>
              <div className="actions-r">
                <button onClick={() => window.print()}>🖨 {t.print}</button>
                <button className="primary" onClick={() => setStep(3)}>{t.applyFix} →</button>
              </div>
            </div>
          </section>
        )}

        {step === 2 && <PrintReport t={t} L={L} />}

        {step === 3 && (
          <section className="card">
            <div className="ready">
              <div className="big-ok">✓</div>
              <h2>{t.s4title}</h2>
              <p className="sub">{t.s4sub}</p>
              <div className="ready-save">{t.readySave(savings.taka, savings.days)}</div>
            </div>
            <Timeline lang={lang} />
            <ul className="resolved">
              {findings.map((f) => (
                <li key={f.id}>
                  <span className="dot" style={{ background: SEV.green }} />
                  <b>{L(f.title)}</b> — {L(f.resolved)}
                </li>
              ))}
            </ul>
            <Calculator lang={lang} />
            <p className="note">{t.note}</p>
            <div className="actions">
              <button onClick={() => setStep(2)}>← {t.back}</button>
              <div className="actions-r">
                <button onClick={() => window.print()}>🖨 {t.print}</button>
                <button className="primary" onClick={restart}>{t.restart}</button>
              </div>
            </div>
          </section>
        )}
        </>}
      </main>

      <footer>{t.footer}</footer>
    </div>
  )
}
