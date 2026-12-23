import { Suspense } from "react";
import type { Metadata } from "next";
import styles from "./page.module.css";
import FaqItem from "../../../components/ui/FaqItem/FaqItem";
import MessManagerModal from "./MessManagerModal";
import { MESSY_APP_LINKS } from "../../../constants/messyAppLinks";
import {
  Bike,
  BarChart2,
  Globe,
  Download,
  UserPlus,
  TrendingUp,
  Star,
  Smartphone,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  Layers,
  Sparkles,
  Building2,
  UserCheck,
  MapPin,
  Receipt,
} from "lucide-react";
import {
  UtensilsCrossed,
  Users,
  ShieldCheck,
  Settings,
} from "../../../components/ui/SvgIcon/SvgIcon";

export const metadata: Metadata = {
  title: "Messy – Mess Management Software for Mess Owners",
  description:
    "Manage subscriptions, billing, menus and deliveries with Messy. Mess management software for food businesses in Dubai, the UAE, Qatar, Kerala and Bangalore.",
  alternates: { canonical: "/mess-manager" },
  openGraph: {
    title: "Messy – Mess Management Software for Mess Owners",
    description:
      "Manage subscriptions, billing, menus and deliveries with Messy. Mess management software for food businesses in Dubai, the UAE, Qatar, Kerala and Bangalore.",
    url: "/mess-manager",
    images: ["/seo/og-mess-manager.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Messy – Mess Management Software for Mess Owners",
    description:
      "Manage subscriptions, billing, menus and deliveries with Messy. Mess management software for food businesses in Dubai, the UAE, Qatar, Kerala and Bangalore.",
    images: ["/seo/og-mess-manager.png"],
  },
};

const FEATURES = [
  {
    icon: Users,
    title: "Customer and Subscription Management",
    desc: "Keep customer details, active meal plans, and renewal dates in one place. Add members quickly, filter subscribers by plan, and track daily or monthly subscriptions without paper registers.",
  },
  {
    icon: UtensilsCrossed,
    title: "Daily Menus and Kitchen Planning",
    desc: "Set up daily or weekly menus across breakfast, lunch, and dinner, and reuse preset menus when needed. See how many meals to cook each day before kitchen preparation begins.",
  },
  {
    icon: Receipt,
    title: "Billing and Payment Tracking",
    desc: "Record customer payments, check pending dues, and issue invoices or receipts. Keep payment histories clear so monthly renewals and follow-ups stay accurate.",
  },
  {
    icon: Bike,
    title: "Delivery Management",
    desc: "Bring daily orders into one delivery list. Add delivery staff or riders, assign routes, and update delivery statuses as meals reach customers.",
  },
  {
    icon: BarChart2,
    title: "Expenses and Business Reports",
    desc: "Log day-to-day kitchen expenses alongside customer collections. Review revenue totals, pending payments, and cash flow summaries from your dashboard.",
  },
  {
    icon: Globe,
    title: "Kitchen Website Creation",
    desc: "Publish a ready-made kitchen website with your brand name, logo, food photos, and custom domain support—making it easy to share your plans with customers online.",
  },
];

const BENEFITS = [
  {
    icon: Layers,
    title: "Know who has an active plan",
    desc: "See active subscribers, meal preferences, and upcoming renewals at a glance without flipping through notebooks.",
  },
  {
    icon: UtensilsCrossed,
    title: "Cook the right amount each day",
    desc: "Match daily menus with active subscriptions so your kitchen prepares accurate meal quantities.",
  },
  {
    icon: Receipt,
    title: "Follow up on pending dues easily",
    desc: "Spot unpaid balances and partial collections early so month-end follow-ups stay straightforward.",
  },
  {
    icon: Users,
    title: "Handle different plans side by side",
    desc: "Manage single-meal, two-meal, weekday, and full-month subscribers together without separate spreadsheets.",
  },
  {
    icon: Bike,
    title: "Keep daily deliveries on track",
    desc: "Give riders clear delivery lists and track order completions across residential and office stops.",
  },
  {
    icon: CheckCircle2,
    title: "Cut down repetitive manual work",
    desc: "Replace scattered WhatsApp notes and paper registers with one clear mess management system.",
  },
];

const STEPS = [
  {
    number: 1,
    Icon: Download,
    title: "Download the App",
    desc: "Install the mobile app on Android or iPhone and set up your food business profile.",
  },
  {
    number: 2,
    Icon: Settings,
    title: "Set Menus and Meal Plans",
    desc: "Add your meal plans, pricing, and weekly breakfast, lunch, or dinner schedules.",
  },
  {
    number: 3,
    Icon: UserPlus,
    title: "Add Customers and Riders",
    desc: "Enter subscriber details, assign their meal plans, and add the staff handling daily deliveries.",
  },
  {
    number: 4,
    Icon: TrendingUp,
    title: "Run Daily Operations",
    desc: "Check cooking quantities, assign deliveries, and record collections and kitchen expenses each day.",
  },
];

const AUDIENCES = [
  {
    icon: UserCheck,
    title: "Mess Owners",
    desc: "Owners who want a clear daily view of active subscribers, collections, expenses, and deliveries.",
  },
  {
    icon: UtensilsCrossed,
    title: "Tiffin Service Operators",
    desc: "Tiffin kitchens managing recurring weekly or monthly meal boxes across offices and homes.",
  },
  {
    icon: Users,
    title: "Mess Managers & Kitchen Staff",
    desc: "Managers handling daily menu updates, meal prep counts, renewals, and rider assignments.",
  },
  {
    icon: Building2,
    title: "Home Kitchens & Hostel Messes",
    desc: "Independent home kitchens and hostel mess operators replacing manual registers with mess management software.",
  },
];

const REGIONAL_SCENARIOS = [
  {
    region: "Dubai & UAE",
    title: "Manage Monthly Meal Subscriptions and Deliveries in Dubai & the UAE",
    desc: "Running a mess in Dubai? You might have customers expecting lunch at their office and dinner at their apartment. Messy helps you organise meal plans, assign deliveries and keep track of outstanding payments across your daily operations.",
  },
  {
    region: "Qatar",
    title: "Manage Meal Subscriptions and Shift-Based Deliveries in Qatar",
    desc: "Running a mess or tiffin service in Doha? Some customers may need breakfast before an early shift, while others subscribe to lunch and dinner. Messy helps you organise meal schedules, check how many portions to prepare, record payments and coordinate daily deliveries.",
  },
  {
    region: "Kerala",
    title: "Make Everyday Mess Management Simpler in Kerala",
    desc: "Some customers subscribe to lunch alone, while others need all three meals. With Messy, you can organise different meal plans, check daily cooking requirements and record customer payments and kitchen expenses without maintaining multiple registers.",
  },
  {
    region: "Bangalore / Bengaluru",
    title: "Manage PG Meals, Office Lunches and Tiffin Services in Bangalore",
    desc: "A weekday office lunch subscription works differently from a full-month PG meal plan. Messy helps you manage both in Bengaluru, so you can check who's receiving meals, plan what to prepare and organise deliveries for the day.",
  },
];

const FAQS = [
  {
    q: "What is Messy?",
    a: "Messy is a mess management app built for mess owners, tiffin service operators, and home kitchens. It brings customer subscriptions, daily menus, kitchen preparation counts, payment records, expenses, and deliveries together in one app.",
  },
  {
    q: "How does mess management software work?",
    a: "Instead of tracking subscribers in notebooks and chat threads, you add your meal plans, menus, and customers once. Each day, you can check how many meals to prepare, assign deliveries to riders, and record customer payments and kitchen expenses.",
  },
  {
    q: "Can I manage monthly meal subscriptions with Messy?",
    a: "Yes. You can create custom meal plans and pricing, assign customers to daily or monthly subscriptions, filter members by plan, and track active subscriptions and renewals.",
  },
  {
    q: "How can I track customer payments and pending dues?",
    a: "Messy lets you record customer payments, view pending dues and balances, and generate invoices or receipts so you know who has paid and who needs a reminder.",
  },
  {
    q: "Can Messy help manage a tiffin service?",
    a: "Yes. Tiffin services can use Messy to organise recurring meal schedules, plan daily food quantities, assign delivery staff, and track payments and kitchen expenses.",
  },
  {
    q: "How does Messy help with daily kitchen preparation?",
    a: "By connecting your daily or weekly menus with active customer subscriptions, Messy helps your kitchen estimate what needs to be cooked each day before preparation starts.",
  },
  {
    q: "Does Messy support delivery management and a kitchen website?",
    a: "Yes. You can group daily orders into a delivery list, assign them to riders, and update delivery statuses. Messy also includes a ready-made kitchen website builder with custom domain support.",
  },
  {
    q: "Is Messy suitable for mess businesses in Dubai and the UAE?",
    a: "Yes. Food businesses in Dubai and across the UAE can use Messy to manage monthly meal subscriptions, office and residential deliveries, and pending customer payments. Messy is also listed on the UAE Apple App Store.",
  },
  {
    q: "Can Messy be used by mess and tiffin businesses in Kerala and Bangalore?",
    a: "Yes. Mess owners, home kitchens, PG meal services, and tiffin operators in Kerala and Bangalore (Bengaluru) can use Messy to manage varied meal plans, daily kitchen prep, payments, expenses, and deliveries.",
  },
  {
    q: "Can Messy help manage a mess or tiffin service in Qatar?",
    a: "For a mess or tiffin service in Doha or elsewhere in Qatar, Messy can help organise customer subscriptions, plan daily meal quantities, record payments and manage deliveries for customers with different meal schedules.",
  },
  {
    q: "Where can I download Messy?",
    a: "Use the Google Play Store and Apple App Store links on this page to check the official app download.",
  },
];

function StoreButtons() {
  return (
    <div className={styles["store-btns"]}>
      <a
        href={MESSY_APP_LINKS.android}
        target="_blank"
        rel="noopener noreferrer"
        className={styles["store-btn"]}
        aria-label="Download Messy on Google Play"
      >
        <img
          src="/Playstore.svg"
          alt="Google Play"
          className={styles["store-btn-icon"]}
        />
        <div className={styles["store-btn-text"]}>
          <span className={styles["store-btn-label"]}>GET IT ON</span>
          <span className={styles["store-btn-name"]}>Google Play</span>
        </div>
      </a>
      <a
        href={MESSY_APP_LINKS.ios}
        target="_blank"
        rel="noopener noreferrer"
        className={styles["store-btn"]}
        aria-label="Download Messy on the App Store"
      >
        <img
          src="/Apple.svg"
          alt="App Store"
          className={`${styles["store-btn-icon"]} ${styles["store-btn-icon--invert"]}`}
        />
        <div className={styles["store-btn-text"]}>
          <span className={styles["store-btn-label"]}>Download on the</span>
          <span className={styles["store-btn-name"]}>App Store</span>
        </div>
      </a>
    </div>
  );
}

export default function MessManagerPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Messy",
    alternateName: "Messy - The Mess Manager",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS",
    url: "https://messmeals.com/mess-manager",
    downloadUrl: [MESSY_APP_LINKS.android, MESSY_APP_LINKS.ios],
    description:
      "Messy is a mess management app for mess owners, tiffin services, and home kitchens to manage customer subscriptions, daily menus, kitchen prep, billing and dues, expenses, deliveries, and a kitchen website.",
    publisher: {
      "@type": "Organization",
      name: "PALQAR LLC",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://messmeals.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Messy – Mess Management Software",
        item: "https://messmeals.com/mess-manager",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className={styles.page}>
        {/* HERO SECTION */}
        <section className={styles.hero}>
          <div className={styles["hero-left"]}>
            <div className={styles["hero-badge"]}>
              <Smartphone size={15} />
              <span>For Mess Owners, Tiffin Services &amp; Home Kitchens</span>
            </div>
            <h1 className={styles["hero-title"]}>
              Run Your Mess Business with{" "}
              <span className={styles["hero-highlight"]}>Messy</span>
            </h1>
            <div className={styles["hero-text-block"]}>
              <p>
                Know how many meals to prepare, who has paid, whose subscription
                is due and which deliveries are pending. Messy brings your
                everyday mess management tasks together in one easy-to-use app.
              </p>
            </div>

            <div className={styles["hero-actions"]}>
              <a href="#download" className={styles["hero-btn-primary"]}>
                Download Messy <ArrowRight size={17} />
              </a>
              <a href="#how-it-works" className={styles["hero-btn-secondary"]}>
                See How It Works
              </a>
            </div>

            <div className={styles["trust-row"]}>
              {[
                "Built for mess and tiffin owners",
                "Available on Android and iPhone",
                "Subscriptions, billing & deliveries",
              ].map((label) => (
                <div key={label} className={styles["trust-item"]}>
                  <ShieldCheck size={15} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles["hero-right"]}>
            <div className={styles["hero-circle"]} />
            <div className={styles["hero-decoration-text"]}>
              <span>
                Your
                <br />
                mess business
                <br />
                in your hands
              </span>
              <svg
                className={styles["hero-curved-arrow"]}
                width="36"
                height="48"
                viewBox="0 0 36 48"
                fill="none"
              >
                <path
                  d="M28 4C32 18 26 34 10 44"
                  stroke="#55C500"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M10 44L16 40"
                  stroke="#55C500"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M10 44L12 36"
                  stroke="#55C500"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className={styles["hero-sparks"]}>
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                <path
                  d="M14 14L6 6"
                  stroke="#55C500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M24 12L20 4"
                  stroke="#55C500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M33 16L41 10"
                  stroke="#55C500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <img
              src="/messappmock.png"
              alt="Mobile app mockup showing a mess revenue overview and weekly menu editor"
              className={styles["hero-mockup"]}
            />
          </div>
        </section>

        {/* SECTION 2: FEATURES */}
        <section className={styles.features} id="features">
          <div className={styles["section-header"]}>
            <div className={styles["section-icon-wrap"]}>
              <Star size={22} />
            </div>
            <div>
              <h2 className={styles["section-title"]}>
                Everything You Need to Manage Your Mess
              </h2>
              <p className={styles["section-subtitle"]}>
                Messy puts customer subscriptions, kitchen planning, billing
                records, expenses, and deliveries into one practical mess
                management software.
              </p>
            </div>
          </div>

          <div className={styles["features-grid"]}>
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className={styles["feature-card"]}>
                  <div className={styles["feature-icon"]}>
                    <Icon size={28} />
                  </div>
                  <h3 className={styles["feature-title"]}>{f.title}</h3>
                  <p className={styles["feature-desc"]}>{f.desc}</p>
                </div>
              );
            })}
          </div>

          <div className={styles["features-cta"]}>
            <a href="#how-it-works" className={styles["features-cta-btn"]}>
              See How Messy Works <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* SECTION 3: BENEFITS */}
        <section className={styles.benefits} id="benefits">
          <div className={styles["section-header"]}>
            <div className={styles["section-icon-wrap"]}>
              <TrendingUp size={22} />
            </div>
            <div>
              <h2 className={styles["section-title"]}>
                Less Manual Follow-Up. Clearer Daily Control.
              </h2>
              <p className={styles["section-subtitle"]}>
                Instead of checking separate registers and chat threads between
                meal times, keep the answers you need for the day right in front
                of you.
              </p>
            </div>
          </div>

          <div className={styles["benefits-grid"]}>
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className={styles["benefit-card"]}>
                  <div className={styles["benefit-card-header"]}>
                    <div className={styles["benefit-icon"]}>
                      <Icon size={20} />
                    </div>
                    <h3 className={styles["benefit-title"]}>{b.title}</h3>
                  </div>
                  <p className={styles["benefit-desc"]}>{b.desc}</p>
                </div>
              );
            })}
          </div>

          <div className={styles["benefits-callout"]}>
            <Sparkles size={20} />
            <span>
              Messy keeps your daily meal counts, customer dues, kitchen
              expenses, and delivery lists organised in one place.
            </span>
          </div>
        </section>

        {/* SECTION 4: HOW IT WORKS */}
        <section className={styles["how-it-works"]} id="how-it-works">
          <div className={styles["section-header"]}>
            <div className={styles["section-icon-wrap"]}>
              <Settings size={22} />
            </div>
            <div>
              <h2 className={styles["section-title"]}>
                Get Started with Messy in Four Simple Steps
              </h2>
              <p className={styles["section-subtitle"]}>
                Set up your plans, menus, and customer list so your daily
                routine runs smoothly.
              </p>
            </div>
          </div>

          <div className={styles["steps-row"]}>
            {STEPS.map((step, idx) => {
              const Icon = step.Icon;
              return (
                <div key={step.number} className={styles["step-wrapper"]}>
                  <div className={styles["step-item"]}>
                    <div className={styles["step-visual"]}>
                      <span className={styles["step-number"]}>{step.number}</span>
                      <div className={styles["step-icon-wrap"]}>
                        <Icon size={26} />
                      </div>
                    </div>
                    <h3 className={styles["step-title"]}>{step.title}</h3>
                    <p className={styles["step-desc"]}>{step.desc}</p>
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div
                      className={styles["step-connector"]}
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div
            className={styles["features-cta"]}
            style={{ marginTop: "44px" }}
          >
            <a href="#download" className={styles["features-cta-btn"]}>
              Get Started with Messy <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* SECTION 5: WHO IT IS FOR */}
        <section className={styles.audience} id="who-it-is-for">
          <div className={styles["section-header"]}>
            <div className={styles["section-icon-wrap"]}>
              <Users size={22} />
            </div>
            <div>
              <h2 className={styles["section-title"]}>
                A Mess Management App Built for People Who Run a Mess
              </h2>
              <p className={styles["section-subtitle"]}>
                Whether you run a neighbourhood mess, a home kitchen, or a daily
                tiffin service, Messy adapts to how your team serves customers.
              </p>
            </div>
          </div>

          <div className={styles["audience-grid"]}>
            {AUDIENCES.map((aud) => {
              const Icon = aud.icon;
              return (
                <div key={aud.title} className={styles["audience-card"]}>
                  <div className={styles["audience-icon"]}>
                    <Icon size={26} />
                  </div>
                  <h3 className={styles["audience-title"]}>{aud.title}</h3>
                  <p className={styles["audience-desc"]}>{aud.desc}</p>
                </div>
              );
            })}
          </div>

          <div className={styles["audience-callout"]}>
            <p>
              Whether you serve regular monthly subscribers or manage daily
              tiffin routes, Messy helps keep everyday work clear.
            </p>
            <a
              href="#download"
              className={styles["features-cta-btn"]}
              style={{ marginTop: "18px" }}
            >
              Download Messy <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* SECTION 6: LOCATION-SPECIFIC BUSINESS CONTENT */}
        <section className={styles.locations} id="local-food-businesses">
          <div className={styles["section-header"]}>
            <div className={styles["section-icon-wrap"]}>
              <MapPin size={22} />
            </div>
            <div>
              <h2 className={styles["section-title"]}>
                Mess Management Software for Local Food Businesses
              </h2>
              <p className={styles["section-subtitle"]}>
                Meal subscription businesses handle different customer routines
                across every city. See how Messy supports day-to-day operations
                in Dubai, the UAE, Qatar, Kerala, and Bangalore.
              </p>
            </div>
          </div>

          <div className={styles["locations-grid"]}>
            {REGIONAL_SCENARIOS.map((item) => (
              <article key={item.region} className={styles["location-card"]}>
                <span className={styles["location-label"]}>{item.region}</span>
                <h3 className={styles["location-title"]}>{item.title}</h3>
                <p className={styles["location-desc"]}>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
        <section className={styles.faq} id="faq">
          <div className={styles["faq-header"]}>
            <div className={styles["section-icon-wrap"]}>
              <HelpCircle size={22} />
            </div>
            <div>
              <h2 className={styles["section-title"]}>
                Frequently Asked Questions About Messy
              </h2>
              <p className={styles["section-subtitle"]}>
                Straight answers about Messy, meal subscription management, and
                getting started.
              </p>
            </div>
          </div>

          <div className={styles["faq-list"]}>
            {FAQS.map((item, idx) => (
              <FaqItem key={idx} q={item.q} a={item.a} index={idx} />
            ))}
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className={styles.cta} id="download">
          <div className={styles["cta-inner"]}>
            <div className={styles["cta-icon-wrap"]}>
              <Smartphone size={28} />
            </div>
            <div className={styles["cta-text"]}>
              <h2>Ready to Make Mess Management Easier?</h2>
              <p>
                You started your food business to serve good meals and build
                steady customer relationships—not to spend evenings sorting
                through paper registers and payment follow-ups.
              </p>
              <p>
                Keep your meal plans, daily kitchen prep, billing records,
                expenses, and deliveries together in Messy.
              </p>
              <span className={styles["cta-tagline"]}>
                Messy — A simpler way to manage your mess business.
              </span>
            </div>
            <StoreButtons />
          </div>
        </section>
      </main>

      <Suspense fallback={null}>
        <MessManagerModal />
      </Suspense>
    </>
  );
}
