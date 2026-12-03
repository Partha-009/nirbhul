import React, { useState } from 'react'
import { lc, documents, findings } from './data.js'

const T = {
  en: {
    tagline: 'AI that checks export LC documents before the bank does',
    proto: 'Prototype · sample data only',
    steps: ['Upload LC', 'Upload documents', 'Get the report', 'Ready for bank'],
    s1title: 'Upload your Letter of Credit',
    s1sub: 'PDF or SWIFT MT700 text. Nirbhul turns it into a checklist.',
    drop: 'Drop the LC here, or',
    loadLc: 'Load sample LC',
    lcRead: 'LC read successfully',
    issuing: 'Issuing bank',
    swiftOk: 'SWIFT code format valid',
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
    footer: 'Aethermind 2026 · Team Bracu Phoenix · Prototype for Round 1 — no real documents are processed',
  },
  bn: {
    tagline: 'ব্যাংকের আগেই রপ্তানি এলসি-র কাগজ যাচাই করে যে AI',
    proto: 'প্রোটোটাইপ · শুধু নমুনা তথ্য',
    steps: ['এলসি আপলোড', 'কাগজ আপলোড', 'রিপোর্ট', 'ব্যাংকের জন্য প্রস্তুত'],
    s1title: 'আপনার লেটার অব ক্রেডিট আপলোড করুন',
    s1sub: 'PDF বা SWIFT MT700 টেক্সট। নির্ভুল এটাকে একটা চেকলিস্টে রূপ দেয়।',
    drop: 'এলসি এখানে দিন, অথবা',
    loadLc: 'নমুনা এলসি লোড করুন',
    lcRead: 'এলসি পড়া হয়েছে',
    issuing: 'ইস্যুকারী ব্যাংক',
    swiftOk: 'SWIFT কোডের ফরম্যাট সঠিক',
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
    footer: 'Aethermind 2026 · Team Bracu Phoenix · রাউন্ড ১-এর প্রোটোটাইপ — কোনো আসল কাগজ প্রসেস হয় না',
  },
}

const SEV = { red: 'var(--red)', amber: 'var(--amber)', green: 'var(--green)' }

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
  const t = T[lang]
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
          <span className="logo">Nirbhul</span>
          <span className="logo-bn">নির্ভুল</span>
          <span className="tag">{t.tagline}</span>
        </div>
        <div className="right">
          <span className="proto">{t.proto}</span>
          <div className="lang" role="group" aria-label="Language">
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'bn' ? 'on' : ''} onClick={() => setLang('bn')}>বাংলা</button>
          </div>
        </div>
      </header>

      <Stepper step={step} t={t} />

      <main>
        {step === 0 && (
          <section className="card">
            <h2>{t.s1title}</h2>
            <p className="sub">{t.s1sub}</p>
            {!lcLoaded ? (
              <div className="drop">
                <div className="drop-icon">⇪</div>
                <p>{t.drop}</p>
                <button className="primary" onClick={() => setLcLoaded(true)}>{t.loadLc}</button>
              </div>
            ) : (
              <>
                <div className="ok-banner">✓ {t.lcRead} — LC {lc.number}</div>
                <div className="grid2">
                  <div>
                    <h3>{t.keyTerms}</h3>
                    <table className="kv">
                      <tbody>
                        <tr><td>{t.issuing}</td><td>{lc.issuingBank}<div className="mini ok">✓ {t.swiftOk}</div></td></tr>
                        <tr><td>{t.applicant}</td><td>{lc.applicant}</td></tr>
                        <tr><td>{t.beneficiary}</td><td>{lc.beneficiary}</td></tr>
                        {lc.fields.map((f) => (
                          <tr key={f.code}><td><span className="code">{f.code}</span>{L(f)}</td><td>{f.value}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <h3>{t.required}</h3>
                    <ul className="checklist">
                      {lc.required.map((r) => <li key={r.id}>{L(r)}</li>)}
                    </ul>
                  </div>
                </div>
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
            <div className="report">
              <ul className="findings">
                {findings.map((f) => (
                  <li key={f.id} className={f.id === selected ? 'sel' : ''} onClick={() => setSelected(f.id)}>
                    <span className="dot" style={{ background: SEV[f.severity] }} />
                    <div>
                      <div className="ftitle">{L(f.title)}</div>
                      <div className="fdetail">{L(f.detail)}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="detail">
                <div className="dtitle" style={{ color: SEV[sel.severity] }}>{L(sel.title)}</div>
                <div className="lbl">{t.evidence}</div>
                <DocPreview doc={selDoc} highlight={sel.row} lang={lang} />
                <div className="lbl">{t.rule}</div>
                <p>{L(sel.rule)}</p>
                <div className="lbl">{t.fix}</div>
                <p>{L(sel.fix)}</p>
              </div>
            </div>
            <div className="actions">
              <button onClick={() => setStep(1)}>← {t.back}</button>
              <button className="primary" onClick={() => setStep(3)}>{t.applyFix} →</button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="card">
            <div className="ready">
              <div className="big-ok">✓</div>
              <h2>{t.s4title}</h2>
              <p className="sub">{t.s4sub}</p>
            </div>
            <ul className="resolved">
              {findings.map((f) => (
                <li key={f.id}>
                  <span className="dot" style={{ background: SEV.green }} />
                  <b>{L(f.title)}</b> — {L(f.resolved)}
                </li>
              ))}
            </ul>
            <p className="note">{t.note}</p>
            <div className="actions">
              <button onClick={() => setStep(2)}>← {t.back}</button>
              <button className="primary" onClick={restart}>{t.restart}</button>
            </div>
          </section>
        )}
      </main>

      <footer>{t.footer}</footer>
    </div>
  )
}
