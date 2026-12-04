# Nirbhul (নির্ভুল)

**AI that checks export LC documents before the bank does — so Bangladeshi exporters can get paid the first time.**

Aethermind 2026 · Track: Industry and Enterprise Automation · Team Bracu Phoenix (AM26-0344)
UN SDG targets: **9.3** (primary) and **8.2**

> **Round 1 status:** this repository contains only a **static frontend prototype** with sample data and documentation, as the competition rules require before 11 December 2026, 12:00 PM. There is no backend, database, API integration or AI/ML code in this repository yet.

- **Live prototype:** https://nirbhul.vercel.app
- **Pitch deck:** https://drive.google.com/file/d/1Uv4EtarstAWyxAfSiA0eZnyEgwDPj4SW/view
- **Video pitch:** _add the YouTube link here_

## The problem

Under a Letter of Credit (LC), banks pay against documents, not goods. One wrong amount, date, weight or signature in the invoice, bill of exchange, packing list, Bill of Lading or certificate of origin makes the set *discrepant*: it is refused, fees are charged and payment is delayed by 15–20 days (bank interview, 2026). In Bangladesh these documents are still checked by hand, and SME exporters rarely have in-house trade-document experts.

## What Nirbhul does

1. **Upload the LC** (PDF or SWIFT MT700 text) — Nirbhul turns it into a checklist of required documents, dates, amount, tolerance and ports.
2. **Upload the shipping documents** — scans or phone photos.
3. **Get the report** — every discrepancy is highlighted on the document, with the LC field or UCP 600 rule, a severity and a suggested fix, in Bangla and English.
4. **Fix and re-check** — submit a clean set to the bank.

## What this prototype shows

A clickable walkthrough of the four steps above, using one sample LC (No. 0123/26) and five sample documents with planted discrepancies:

| Severity | Finding | Rule |
|---|---|---|
| Red | Bill of exchange USD 98,500 vs invoice USD 95,800 | UCP 600 Art. 14(d); field 46A |
| Red | B/L on-board 18 Mar 2026 after latest shipment date 15 Mar 2026 | Field 44C |
| Red | Packing list 12,500 kg vs B/L 12,600 kg | UCP 600 Art. 14(d) |
| Red | Certificate of origin not signed | Field 46A |
| Amber | "Mens Cotton Shirts" vs "Men's cotton shirts" — needs human review | UCP 600 Art. 14(e) |
| Green | Invoice within LC amount ±5% | Fields 32B, 39A |
| Green | Presented within 21 days of shipment | UCP 600 Art. 14(c) |

Also shown in the prototype (frontend only, sample content):

- **Evidence on the page** — each finding is boxed on a rendering of the document where it was found, with a switch to the extracted fields.
- **Cost of a discrepancy** — a card showing what one real discrepancy cost an exporter we interviewed (about ৳22,000 and 18 days of delay).
- **Draft correction messages** — a ready-to-send message for each finding, addressed to the right party (buyer, freight forwarder, chamber or own team), with Copy and Share on WhatsApp. In the full product the AI drafts these.
- **Print / save as PDF** — a printable report of all findings, rules and fixes.
- **Fake-LC check (preview)** — a format and country check on the issuing bank's SWIFT code; a live registry check is on the roadmap.

All names, banks and numbers are fictional sample data. No real documents are uploaded or processed.

## Planned architecture (build phase, 11–20 December 2026)

1. **Extract** — OCR + LLM turn each document into structured fields, each linked to its location on the page as evidence.
2. **Rule engine** — deterministic UCP 600 checks: dates, amounts and tolerance, presentation period, required documents.
3. **Cross-check** — invoice vs bill of exchange vs packing list vs B/L.
4. **AI judge** — real conflict vs harmless difference (UCP 600 Art. 14(d)); turns free-text LC conditions (field 47A) into rules.
5. **Human review** — low-confidence results are flagged; the AI never makes a final call alone.

Planned stack: React · Python (FastAPI) · PostgreSQL · OCR · LLM with structured JSON output.

## Run the prototype locally

```bash
npm install
npm run dev
```

Build for production with `npm run build` (output in `dist/`).

## Tech used in this prototype

- React 18 and Vite 5
- Self-hosted Space Grotesk for the interface, IBM Plex Mono for figures, and Noto Sans Bengali for Bangla. The fonts' SIL Open Font Licenses ship in [public/font-licenses](public/font-licenses).

## AI and third-party tool disclosure (Rule 7.2)

- The prototype UI code and sample data were drafted with the help of an AI assistant (Claude, by Anthropic) and reviewed and edited by the team.
- The typography and display-only number animations were prepared with OpenAI Codex.
- The pitch deck research and drafting were also assisted by Claude.
- Open-source libraries used: React, Vite (MIT licence).

## Team

- **Partha Chakraborty** — team lead · backend · GitHub repository
- **Sumit Saha** — frontend
- **Sadman Shariar Sporsho** — AI lead · video pitch

Domain input: interviews with a bank trade-finance officer and a leather-goods exporter (December 2026).

## Licence

MIT — see [LICENSE](LICENSE).
