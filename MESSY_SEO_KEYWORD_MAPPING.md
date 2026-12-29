# MessMeals — Messy SEO Keyword Mapping

> **Important Notes:**
> - **Rankgen Proposal Status:** No Rankgen SEO proposal document exists in `d:\messmeals-user-site` or its git history.
> - **No Fabricated Metrics:** Search volumes, keyword difficulty scores, CPC, and expected rankings are not invented. Regional and candidate keywords require **Google Keyword Planner validation** (segmented by UAE/Dubai, Qatar/Doha, India/Kerala, and Bengaluru).
> - **Primary Search Hierarchy (Phase 2):** Targets **`"Mess Manager"`** and **`"Mess Manager App"`** as the core primary keywords on `/mess-manager` and Homepage `PartnerSection`, with **Messy** used naturally as the application name alongside functional and regional owner workflows (`src/data/messyAppData.ts`).
> - **Illustrative Demo Data Distinction:** All figures shown in `/mess-manager/v2/*.webp` mockups (`₹46,850`, `64 active plans`, `96 meal units`, `48 deliveries`, etc.) and the hypothetical `45 scheduled − 2 on leave − 1 cancelled = 42 lunches` example are explicitly labeled as illustrative sample data and are excluded from SEO claims, testimonials, pricing, and structured data.
> - **Brand Boundary:** **MessMeals** targets customer-facing mess discovery keywords (`/` and 53 location pages); **Messy** targets business-facing kitchen management keywords (`/mess-manager`, Homepage `PartnerSection`, `OwnAMess`, `/about`).

---

## 1. Keyword Inventory & Placement Map

### Primary Keywords (Owner-First Hierarchy)

| Keyword | Search Intent | Actual Placement in Implementation | Validation Status |
|---|---|---|---|
| `Mess Manager` / `Mess Manager App` | Commercial Investigation / Brand-Category | `/mess-manager` `<title>` (`Mess Manager App for Meal Plans, Billing & Delivery \| Messy`), meta/OG/Twitter `description` (`mess manager app for subscriptions, daily cooking counts, rider assignments, payments and invoices`), `H1` (`A mess manager for busy kitchens.`), Hero body (`Messy is a mess manager app for mess owners, tiffin services and home kitchens.`), `#screens` `H2` (`See the mess manager app in action`), `#faq` `H2` (`Questions about the mess manager app`), FAQ 1 (`What is a mess manager app?`), canonical `/mess-manager`, `SoftwareApplication` `alternateName` (`Messy - The Mess Manager`); Homepage `PartnerSection` `H2` (`One mess manager for your daily routine.`) & CTA anchor (`Explore the mess manager app`) | Primary target — validate regional volume in Keyword Planner |
| `Messy` | Navigational / Branded Commercial | `/mess-manager` brand header beside mascot, Hero body (`Messy is a mess manager app...`), Hero CTA (`Try Messy free`), Steps (`Install Messy...`), FAQs 1, 12, 13, Download CTA (`Download Messy`), `SoftwareApplication` JSON-LD (`name: "Messy"`, `downloadUrl`s); Homepage `PartnerSection` & `OwnAMess`; `/about` | Application brand name |
| `mess management software` / `mess management app` | Commercial / Category | `/about`, Footer (`Mess Management Software`), and Homepage `OwnAMess`; kept complementary without diluting `/mess-manager` `<title>` / `H1` focus on `"Mess Manager"` and `"Mess Manager App"` | Category term — validate alongside `mess manager` |

### Secondary Functional Keywords

| Keyword | Search Intent | Actual Placement in Implementation | Validation Status |
|---|---|---|---|
| `meal plans` / `subscriptions` / `renewals` | Commercial / Product | `/mess-manager` `<title>` (`Meal Plans`), meta `description` (`subscriptions`), `MessyTour` (`Customers`), Feature 1 (`Customers and subscriptions`), FAQ 2 (`Can I manage monthly subscriptions?`); Homepage `PartnerSection` body | Verified feature term |
| `cooking counts` / `cooking quantities` / `kitchen prep` | Product / Feature | `/mess-manager` meta `description` (`daily cooking counts`), `MessyTour` (`Kitchen prep` / `/mess-manager/v2/prep.webp`), Feature 3 (`Cooking quantities`), Example kitchen day (`How many lunches should you cook?`), FAQ 3 (`How do I know how much to cook?`), FAQ 10 | Verified feature term |
| `billing` / `payments` / `invoices` / `receipts` / `expenses` | Commercial / Product | `/mess-manager` `<title>` (`Billing`), meta `description` (`payments and invoices`), `MessyTour` (`Dashboard` / `/mess-manager/v2/dashboard.webp`), Feature 5 (`Payments, invoices and expenses`), FAQ 4 (`Can I keep track of unpaid bills?`), FAQ 8 (`Can I give customers invoices and receipts?`) | Verified feature term |
| `delivery` / `deliveries` / `rider assignments` / `riders` | Commercial / Product | `/mess-manager` `<title>` (`Delivery`), meta `description` (`rider assignments`), `MessyTour` (`Deliveries`, `Riders`), Feature 4 (`Deliveries and rider assignments`), Steps, Region 1 (`Office lunches and home deliveries`), FAQ 6 (`Can I assign deliveries to my team?`), FAQ 9 | Verified feature term |
| `daily and weekly menus` / `menus` | Product / Feature | `/mess-manager` `MessyTour` (`Menus` / `/mess-manager/v2/menus.webp`), Feature 2 (`Daily and weekly menus`), FAQ 5 (`How do I plan a weekly menu?`) | Verified feature term |
| `kitchen website` / `custom domain` | Product / Feature | `/mess-manager` Feature 6 (`Your own kitchen website`), FAQ 7 (`Can I share my kitchen online?` — connecting an existing domain without code) | Verified feature term |

### Location-Specific Keywords (Dubai, UAE, Qatar, Doha, Kerala, Bangalore)

| Target Market | Candidate Keywords | Actual Placement (`src/data/messyAppData.ts`, `src/app/(site)/mess-manager/page.tsx`, `src/sections/PartnerSection/PartnerSection.tsx`) | Validation Status |
|---|---|---|---|
| **Dubai & the UAE** | `mess manager Dubai`, `mess manager app UAE`, `office lunch delivery Dubai`, `mess management software in Dubai` | `MESSY_REGIONS` Card 1 (`Dubai & the UAE` — `Office lunches and home deliveries`), FAQ 9 (`How can I manage office and home deliveries in Dubai?`), Homepage `PartnerSection` link (`Dubai and the wider UAE`) | **Requires Google Keyword Planner validation (UAE/Dubai)** |
| **Qatar & Doha** | `mess manager Qatar`, `mess manager app Doha`, `tiffin service Doha`, `mess management software in Qatar` | `MESSY_REGIONS` Card 2 (`Qatar` — `Meals around shift changes` / `Doha`), FAQ 10 (`How do I plan meals for different shifts in Qatar?`), Homepage `PartnerSection` link (`Qatar`) | **Requires Google Keyword Planner validation (Qatar/Doha)** |
| **Kerala** | `mess manager Kerala`, `home kitchen app Kerala`, `daily meals monthly plans Kerala`, `mess management software in Kerala` | `MESSY_REGIONS` Card 3 (`Kerala` — `Daily meals and monthly plans`), Homepage `PartnerSection` link (`Kerala`) | **Requires Google Keyword Planner validation (Kerala)** |
| **Bangalore / Bengaluru** | `PG mess app Bangalore`, `tiffin service app Bengaluru`, `weekday tiffin meal plan Bangalore`, `mess management software in Bangalore` | `MESSY_REGIONS` Card 4 (`Bangalore (Bengaluru)` — `Weekday tiffins and PG meals`), FAQ 11 (`Can I offer weekday lunches alongside a full-week plan?`), Homepage `PartnerSection` link (`Bangalore`) | **Requires Google Keyword Planner validation (Bengaluru)** |

---

## 2. Negative / Excluded Keyword Boundaries
- **No `"mess near me"` / `"best mess in..."` targeting on `/mess-manager`:** Preserved exclusively for **MessMeals** (`/` and the 53 customer location pages, including `/qatar` and `/qatar/doha`).
- **No `"shared hostel mess expense calculator"` / `"bachelor mess bazar"` positioning:** Messy targets commercial food businesses (messes, tiffin services, home kitchens), not roommate bill splitting.
- **No unverified product or regional claims:** Excluded invented trial lengths, pricing, payment collection gateways, tax/VAT/GST/QAR/AED/INR compliance, automatic renewals, live GPS tracking, demand forecasting, ingredient calculators, free domain promotions, and accuracy/savings percentages.
