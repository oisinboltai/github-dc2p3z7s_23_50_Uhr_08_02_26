# EnergyOps B2C Implementation Improvements v2
**Date:** 08 February 2026

This plan consolidates all improvement suggestions from competitive feedback on energyops.pro vs leading solar/HVAC sites. Use the checklists to track progress.

---

## Progress Overview

| Phase | Description | Status |
|-------|-------------|--------|
| Phase 0 | Lead service + n8n webhook | [x] Done |
| Phase 1 | FAQ + Financing sections | [x] Done |
| Phase 2 | Calculators + HVAC checklist | [x] Done |
| Phase 3 | Case studies section | [ ] Not started |
| Phase 4 | Blog + articles | [ ] Not started |
| Phase 5 | Navigation + polish | [ ] Not started |

---

## Phase 0: Lead Capture and n8n Webhook (Foundation)

**Goal:** All form submissions become leads sent to n8n webhook for email/workflow handling.

### Checklist

- [x] Create `src/lib/leadService.ts` with central POST function
- [x] Implement `submitLead({ source, data })` using `fetch` to webhook URL
- [x] Use `import.meta.env.VITE_N8N_WEBHOOK_URL` for webhook endpoint
- [x] Add `.env.example` with `VITE_N8N_WEBHOOK_URL=...`
- [x] Integrate lead service into `QuoteFormSection.tsx` on successful submit
- [x] Ensure payload includes `source`, `timestamp`, `data`
- [x] Add error handling (toast on failure, don't block success UX)
- [x ] Test quote form submission triggers webhook (with n8n configured)

---

## Phase 1: FAQ and Financing Sections (Quick Wins)

### 1.1 FAQ Section

- [x] Create `src/components/sections/FAQSection.tsx`
- [x] Use Accordion component for expandable Q&A
- [x] Add consumer-focused questions (solar vs heat pumps, maintenance, incentives, timeline)
- [x] Add FAQ section to `Index.tsx` before FinalCTASection
- [x] Add `#faq` to nav in `Header.tsx`
- [x] Add FAQ link in `Footer.tsx`

### 1.2 Financing, Incentives & Warranties Section

- [x] Create `src/components/sections/FinancingSection.tsx`
- [x] Add Financing block (payment plans, lease vs purchase, 0% APR, no money down)
- [x] Add Incentives block (federal ITC, state rebates, IRA heat pump incentives)
- [x] Add Warranties block (25-year panels, inverter, workmanship)
- [x] Use Accordion or Tabs layout
- [x] Add CTA to "Get a Quote" / "See if you qualify"
- [x] Add Financing section to `Index.tsx`
- [x] Add `#financing` to nav in `Header.tsx`
- [x] In `ServicesSection.tsx`, add "Learn about financing & incentives" link per service card

---

## Phase 2: Interactive Calculators and Checklists

### 2.1 Solar Savings Calculator

- [x] Create `src/components/sections/SavingsCalculator.tsx`
- [x] Add inputs: monthly bill (or kWh), property type, roof orientation/shade
- [x] Add calculation logic (system size, cost range, annual savings, payback years)
- [x] Display outputs in clear summary
- [x] Add optional "Email my estimate" with email/name/phone capture
- [x] Call lead service with `source: "savings_calculator"` when contact info submitted
- [x] Add secondary CTA in `HeroSection.tsx` ("Estimate Your Savings")
- [x] Add nav link in `Header.tsx` (e.g. "Estimate Savings")
- [x] Add section or modal to Index page

### 2.2 HVAC Sizing Checklist

- [x] Create `src/components/sections/HVACChecklist.tsx`
- [x] Implement step-by-step checklist (sq footage, heating fuel, goals)
- [x] Output recommended system (air vs ground source) + sizing guidance
- [x] Add optional "Email my results" / "Get a quote" with contact capture
- [x] Call lead service with `source: "hvac_checklist"` when submitted
- [x] Embed in Services section (HVAC card) or as standalone modal/section
- [x] Reuse Progress and step wizard pattern from QuoteFormSection

---

## Phase 3: Visual Case Studies and Project Photos

### 3.1 Case Studies Section

- [ ] Create `src/components/sections/CaseStudiesSection.tsx`
- [ ] Define `caseStudies` data: images, title, projectType, description, metrics
- [ ] Build grid of project cards with photos
- [ ] Use `OptimizedImage` for performance
- [ ] Optional: integrate `Lightbox` for full-screen photo viewing
- [ ] Add Case Studies section to `Index.tsx`
- [ ] Add `#casestudies` to nav in `Header.tsx`
- [ ] Add placeholder or real project images

### 3.2 Testimonials (No Change)

- [ ] Keep testimonials text-focused (no project photos in carousel)
- [ ] Case Studies section serves as visual anchor

---

## Phase 4: Blog and Consumer Articles

### 4.1 Blog Structure

- [ ] Add routes in `App.tsx`: `/blog`, `/blog/:slug`
- [ ] Create `src/pages/BlogIndex.tsx` (listing page)
- [ ] Create `src/pages/BlogPost.tsx` (single article view)
- [ ] Set up content in `src/content/blog/` (JSON or markdown)
- [ ] Add blog link in `Footer.tsx`
- [ ] Optional: add "Blog" or "Resources" to nav

### 4.2 Initial Articles

- [ ] Article 1: Choosing solar vs heat pumps
- [ ] Article 2: Maintenance tips for solar and HVAC
- [ ] Article 3: Federal/state incentives and ROI basics

### 4.3 SEO

- [ ] Add meta tags per article (e.g. react-helmet-async)
- [ ] Dynamic page titles for blog posts

---

## Phase 5: Navigation and Polish

### 5.1 Header Navigation

- [ ] Add "Estimate Savings" (or Calculators) link
- [ ] Add "Case Studies" link
- [ ] Add "Financing" link
- [ ] Add "FAQ" link
- [ ] Add "Blog" link (optional)

### 5.2 Footer

- [ ] Expand footer with links to Financing, FAQ, Blog
- [ ] Keep copyright and branding

### 5.3 Index Page Integration

- [ ] Add all new sections in correct order
- [ ] Verify smooth scroll anchors work
- [ ] Test mobile responsiveness

---

## File Summary

### New Files to Create

| File | Purpose | Done |
|------|---------|------|
| `src/lib/leadService.ts` | Webhook POST to n8n | [x] |
| `src/components/sections/FAQSection.tsx` | Accordion FAQ | [x] |
| `src/components/sections/FinancingSection.tsx` | Financing, incentives, warranties | [x] |
| `src/components/sections/SavingsCalculator.tsx` | Solar savings estimator | [x] |
| `src/components/sections/HVACChecklist.tsx` | Heat pump sizing checklist | [x] |
| `src/components/sections/CaseStudiesSection.tsx` | Project photo grid | [ ] |
| `src/pages/BlogIndex.tsx` | Blog listing | [ ] |
| `src/pages/BlogPost.tsx` | Single article view | [ ] |
| `src/content/blog/*.md` or `*.json` | Article content | [ ] |
| `.env.example` | Webhook URL template | [x] |

### Files to Modify

| File | Changes | Done |
|------|---------|------|
| `src/pages/Index.tsx` | Add new sections | [x] |
| `src/App.tsx` | Add blog routes | [ ] |
| `src/components/Header.tsx` | New nav links | [x] |
| `src/components/Footer.tsx` | Expand with links | [x] |
| `src/components/sections/HeroSection.tsx` | Secondary CTA to calculator | [x] |
| `src/components/sections/QuoteFormSection.tsx` | Integrate lead service | [x] |
| `src/components/sections/ServicesSection.tsx` | Financing link in cards | [x] |

---

## Webhook Payload Reference (for n8n)

```json
{
  "source": "quote",
  "timestamp": "2025-02-08T12:00:00.000Z",
  "data": {
    "projectType": "Solar PV",
    "propertyType": "Residential",
    "location": "Dublin",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+353..."
  }
}
```

**Source values:** `quote` | `savings_calculator` | `hvac_checklist` | `contact`

For calculators, include `data.outputs` with estimated system size, savings, payback.

---

## Implementation Order (Dependency Flow)

1. **Phase 0** – Lead service (required for all forms)
2. **Phase 1** – FAQ + Financing (content-only, no dependencies)
3. **Phase 2** – Calculators (depend on lead service)
4. **Phase 3** – Case studies (standalone)
5. **Phase 4** – Blog (standalone)
6. **Phase 5** – Navigation polish (after sections exist)
