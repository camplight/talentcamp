# Claude Code Instructions — TalentCamp Landing Page

## What this project is
Landing page for TalentCamp by Camplight. A single-page React site targeting CTOs/VPs of Engineering at scale-ups and enterprises. The site positions TalentCamp as a trusted, transparent team extension partner — NOT a classic staffing agency.

Run with: `npm run dev` (Vite, localhost:5173). All work is inside `src/`.

## Working rules
- **No tests.** The user reviews changes visually in the browser.
- **Do not run tests or suggest test setups.** Just describe what you changed.
- **Do not add comments or docstrings** to code you didn't change.
- All source work lives in `src/` — specifically `src/components/`.

## Business context docs (read before writing copy)
```
business-context-docs/talent-service-line-presentation.md
business-context-docs/Talent_service_line V2 Full Internal Version.md
```
Key points to internalize:
- ICP: scale-ups and enterprises with existing engineering teams, EU/Israel
- Buyers: CTOs, VPs Eng, Heads of Product, HR leaders
- Differentiators: 15k+ engineer network, rigorous 4-stage vetting, transparent pricing, long-term guarantees
- Service models: B2B All-in Augmentation (flat monthly rate), Direct Hire +Guarantee (20%), Direct Hire No Guarantee (9%)
- Guarantee: 90-day replacement window, 3–5 screened replacement profiles, no extra fee

## Page sections (in render order)
1. **Navbar** (`Navbar.jsx`) — fixed pill nav, GSAP scroll morph, mobile drawer. Nav links: Why Us (`#features`), Vetting (`#protocol`), Pricing (`#economics`), Community (`#community`)
2. **Hero** (`Hero.jsx`) — full-viewport, GSAP staggered fade-up, Unsplash bg image
3. **Features** (`Features.jsx`) — 3 value-prop cards with looping React animations (no GSAP)
4. **Philosophy** (`Philosophy.jsx`) — large serif statement section, ScrollTrigger parallax
5. **BentoGrid** (`BentoGrid.jsx`) — 5-card bento grid (`#support`), GSAP stagger on scroll: 15k+ network stat, Employer of Record, Streamlined Payroll & Compliance, Software/Hardware on Demand, Dedicated Partner Success
6. **Protocol** (`Protocol.jsx`) — GSAP pinned scroll, 3 stacking vetting-step cards
7. **Economics** (`Economics.jsx`) — pricing tiers, static layout, middle card highlighted
8. **Community** (`Community.jsx`) — 3 community partner cards (`#community`): BDA, Techlight, Patio. Logo assets in `src/assets/images/`. GSAP stagger on scroll.
9. **Footer** (`Footer.jsx`) — brand, single row of nav links (same 4 as navbar), status pill

## Design tokens (Tailwind)
```
background / background-light   #1E1230 / #EDE7F6
primary / primary-gradient       #4B1D8F / #6A2DBE
accent                           #FF6A4D   (coral — CTAs, active states, highlights)

font-sans    Plus Jakarta Sans   headings, nav, buttons
font-body    Inter               body copy, descriptions
font-mono    IBM Plex Mono       labels, tags, monospace UI
font-serif   Playfair Display    large italic drama text (Philosophy only)
```

## Animation patterns
- **GSAP**: used in Hero (entrance), Navbar (scroll morph), Philosophy (ScrollTrigger), Protocol (pinned scroll + ambient SVGs)
- **React state loops**: used in Features.jsx — `useState` + `setTimeout` chains with cleanup. Pattern: single `let timeoutId` variable in useEffect, always points to the latest pending timeout, cleaned up on unmount.
- Do NOT use GSAP for Features.jsx cards — keep those as pure React.

## Features.jsx specifics (most actively developed section)
Static data arrays live outside the component functions:
- `VETTING_STEPS` — 4 items (Cultural Interview → Technical → Expert Validation → Production Ready)
- `COST_LINES` — 3 items: Talent Compensation 80%, Employer Costs & Benefits 8%, HR/Payroll/Compliance 12%
- `GUARANTEE_EVENTS` — 4 items: Engineer starts → 90-day guarantee active → 3–5 profiles shortlisted → Replacement placed

Section title: "Why Engineering Leaders Choose Us"

## What still needs work (known gaps as of this session)
- Philosophy, Protocol, Economics copy has not been reviewed/updated yet
- CTA buttons ("Expand Your Team", "Inquire") are not wired to anything
- No mobile-specific review done on Features cards
