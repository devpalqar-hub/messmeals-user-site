# MessMeals — Messy SEO Keyword Mapping

> **Important Notes:**
> - **Rankgen Proposal Status:** No Rankgen SEO proposal document exists in `d:\messmeals-user-site` or its git history.
> - **No Fabricated Metrics:** Search volumes, keyword difficulty scores, CPC, and expected rankings are not invented. Regional and candidate keywords require **Google Keyword Planner validation** (segmented by UAE/Dubai, Qatar/Doha, India/Kerala, and Bengaluru).
> - **Brand Boundary:** **MessMeals** targets customer-facing mess discovery keywords (`/` and 53 location pages); **Messy** targets business-facing mess management software keywords (`/mess-manager`, Homepage `PartnerSection`, `OwnAMess`, `/about`).

---

## 1. Keyword Inventory & Placement Map

### Primary Keywords

| Keyword | Search Intent | Actual Placement in Implementation | Validation Status |
|---|---|---|---|
| `Messy` / `Messy app` | Navigational / Branded Commercial | `/mess-manager` `<title>`, `H1`, Hero, Features, Benefits, Steps, Audience, FAQs, CTA, `SoftwareApplication` JSON-LD (`name: "Messy"`, `downloadUrl`s); Homepage `PartnerSection` & `OwnAMess`; `/about` | Brand term (new) |
| `mess management software` | Commercial Investigation | `/mess-manager` `<title>`, `og:title`, `twitter:title`, meta/OG/Twitter `description`, Features subtitle, Section 6 H2 (`Mess Management Software for Local Food Businesses`), Audience Card 4, FAQ 2, `BreadcrumbList` JSON-LD; Footer link (`Mess Management Software`) | Existing category term — **validate regional volume in Keyword Planner** |
| `mess management app` | Commercial Investigation | `/mess-manager` Hero body, Section 5 H2, FAQ 1, `SoftwareApplication` description; Homepage `PartnerSection` H2; `/about` Hero & App section | Confirmed existing on-page keyword |
| `mess management system` | Commercial Investigation | `/mess-manager` Benefit 6 (`"one clear mess management system"`) | Candidate — **validate in Keyword Planner** |
| `Messy mess management software` | Branded + Commercial | Covered naturally via `/mess-manager` `<title>` (`Messy – Mess Management Software for Mess Owners`) | Candidate — **validate in Keyword Planner** |
| `mess manager app` *(legacy bridge)* | Commercial / Legacy Branded | Preserved via canonical URL `/mess-manager` and `SoftwareApplication` `alternateName: "Messy - The Mess Manager"` | Confirmed existing keyword |

### Secondary Functional Keywords

| Keyword | Search Intent | Actual Placement in Implementation | Validation Status |
|---|---|---|---|
| `meal subscription management software` / `meal subscriptions` | Commercial / Product | `/mess-manager` meta `description` (`Manage subscriptions...`), Feature 1 (`Customer and Subscription Management`), Benefit 1, FAQ 3, FAQ 8, FAQ 10 | Candidate — **validate in Keyword Planner** |
| `mess billing software` / `billing and payment tracking` | Commercial / Product | `/mess-manager` meta `description` (`billing`), Feature 3 (`Billing and Payment Tracking`), CTA (`billing records`) | Candidate — **validate in Keyword Planner** |
| `tiffin service management software` / `tiffin service` | Commercial Investigation | `/mess-manager` Hero badge (`Tiffin Services`), Audience Card 2 (`Tiffin Service Operators`), FAQ 5 (`Can Messy help manage a tiffin service?`), Section 6 Qatar & Bangalore cards, FAQ 9, FAQ 10 | Candidate — **validate in Keyword Planner** |
| `food business management software` | Commercial Investigation | `/mess-manager` meta `description` (`mess management software for food businesses...`), Section 6 H2 (`Mess Management Software for Local Food Businesses`) | Candidate — **validate in Keyword Planner** |
| `kitchen website` / `kitchen planning` | Product / Feature | `/mess-manager` Feature 2, Feature 6 (`Kitchen Website Creation`), FAQ 6, FAQ 7; Homepage `PartnerSection` | Verified feature term |

### Location-Specific Keywords (Dubai, UAE, Qatar, Doha, Kerala, Bangalore)

| Target Market | Candidate Keywords | Search Intent | Actual Placement (`src/app/(site)/mess-manager/page.tsx` & Homepage) | Validation Status |
|---|---|---|---|---|
| **Dubai** | `Mess management software in Dubai`, `Mess management app in Dubai`, `Mess billing software Dubai`, `Tiffin management software Dubai`, `Meal delivery management software Dubai`, `Monthly mess management app Dubai` | Local Commercial | Meta/OG/Twitter `description` (`Dubai`), Section 6 subtitle (`Dubai`), Section 6 Card 1 H3 (`Manage Monthly Meal Subscriptions and Deliveries in Dubai & the UAE`) & body (`Running a mess in Dubai?...`), FAQ 8 (`mess businesses in Dubai and the UAE`) | **Requires Google Keyword Planner validation (Dubai)** |
| **UAE** | `Mess management software in UAE`, `Mess management app in UAE`, `Mess billing software UAE`, `Monthly mess management software UAE`, `Meal subscription management software UAE`, `Tiffin service management software UAE` | Local Commercial | Meta/OG/Twitter `description` (`the UAE`), Section 6 subtitle (`the UAE`), Section 6 Card 1 label (`Dubai & UAE`) & H3 (`in Dubai & the UAE`), FAQ 8 (`across the UAE`); Homepage `PartnerSection` (`the UAE`) | **Requires Google Keyword Planner validation (UAE)** |
| **Qatar & Doha** | **Primary:** `Mess management software in Qatar`, `Mess management app in Qatar`, `Mess management software in Doha`, `Mess management app in Doha`<br>**Secondary:** `Mess billing software Qatar`, `Tiffin management software Qatar`, `Meal subscription management software Qatar`, `Monthly mess management app Qatar`, `Mess management system Doha`, `Tiffin service management software Doha`, `Food business management software Qatar` | Local Commercial | Meta/OG/Twitter `description` (`Qatar`), Section 6 subtitle (`Qatar`), Section 6 Card 2 label (`Qatar`), H3 (`Manage Meal Subscriptions and Shift-Based Deliveries in Qatar`) & body (`Running a mess or tiffin service in Doha?...`), FAQ 10 (`Can Messy help manage a mess or tiffin service in Qatar?` / `Doha or elsewhere in Qatar...`); Homepage `PartnerSection` (`Kerala, Bangalore, the UAE and Qatar`) | **Requires Google Keyword Planner validation (Qatar & Doha)** |
| **Kerala** | `Mess management software in Kerala`, `Mess management app in Kerala`, `Mess billing software Kerala`, `Monthly mess management system Kerala`, `Home kitchen management software Kerala`, `Tiffin management app Kerala` | Local Commercial | Meta/OG/Twitter `description` (`Kerala`), Section 6 subtitle (`Kerala`), Section 6 Card 3 label (`Kerala`), H3 (`Make Everyday Mess Management Simpler in Kerala`) & body (`meal plans`, `payments and kitchen expenses`), FAQ 9 (`in Kerala and Bangalore`); Homepage `PartnerSection` (`Kerala`) | **Requires Google Keyword Planner validation (Kerala)** |
| **Bangalore / Bengaluru** | `Mess management software in Bangalore`, `Mess management app in Bangalore`, `Mess management software in Bengaluru`, `PG mess management software Bangalore`, `Tiffin service management software Bangalore`, `Meal subscription management app Bangalore` | Local Commercial | Meta/OG/Twitter `description` (`Bangalore`), Section 6 subtitle (`Bangalore`), Section 6 Card 4 label (`Bangalore / Bengaluru`), H3 (`Manage PG Meals, Office Lunches and Tiffin Services in Bangalore`) & body (`Bengaluru`, `PG meal plan`, `office lunch subscription`), FAQ 9 (`Bangalore (Bengaluru)`); Homepage `PartnerSection` (`Bangalore`) | **Requires Google Keyword Planner validation (Bengaluru)** |

---

## 2. Negative / Excluded Keyword Boundaries
- **No `"mess near me"` / `"best mess in..."` targeting on `/mess-manager`:** Preserved exclusively for **MessMeals** (`/` and the 53 customer location pages, including `/qatar` and `/qatar/doha`).
- **No `"shared hostel mess expense calculator"` / `"bachelor mess bazar"` positioning:** Messy targets commercial food businesses (messes, tiffins, home kitchens), not roommate bill splitting.
- **No unverified regional compliance modifiers:** Excluded `QAR`, `AED`, `INR`, `VAT`, `GST`, local payment gateways, automatic shift scheduling, and guaranteed delivery times.

---

## 3. Keywords Requiring Future Google Keyword Planner Validation
Before any Phase 3 expansion (e.g., dedicated regional landing pages or blog content), validate monthly search volume and commercial intent in Google Keyword Planner for:
1. **Qatar & Doha:** `"mess management software Qatar"`, `"mess management app Qatar"`, `"mess management software Doha"`, `"tiffin management software Qatar"`, `"meal subscription management software Qatar"`.
2. **Dubai & UAE:** `"mess management software Dubai"`, `"tiffin management software UAE"`, `"meal subscription software Dubai"`, `"monthly mess app UAE"`.
3. **India (Kerala & Bengaluru):** `"mess management software"`, `"mess management app"`, `"mess billing software"`, `"tiffin service software"`, `"PG mess management software Bangalore"`.
4. **Entity Disambiguation:** Monitor Google Search Console impressions for `"messy app"` vs. `"messy mess management software"` once re-indexed.
