import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bike,
  CalendarDays,
  CookingPot,
  Globe,
  Plus,
  ReceiptText,
  Smartphone,
  Users,
} from "lucide-react";
import MessManagerModal from "./MessManagerModal";
import MessyTour from "../../../components/messy/MessyTour";
import { MESSY_APP_LINKS } from "../../../constants/messyAppLinks";
import {
  MESSY_COPY,
  MESSY_FAQS,
  MESSY_FEATURES,
  MESSY_REGIONS,
  MESSY_SCREEN_CHOICES,
  MESSY_SEO,
  MESSY_STEPS,
  type MessyFeature,
} from "../../../data/messyAppData";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: MESSY_SEO.title,
  description: MESSY_SEO.description,
  alternates: { canonical: MESSY_SEO.canonicalPath },
  openGraph: {
    title: MESSY_SEO.title,
    description: MESSY_SEO.description,
    url: MESSY_SEO.canonicalPath,
    type: "website",
    images: [
      {
        url: MESSY_SEO.ogImagePath,
        width: 1200,
        height: 630,
        alt: MESSY_SEO.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: MESSY_SEO.title,
    description: MESSY_SEO.description,
    images: [MESSY_SEO.ogImagePath],
  },
};

function FeatureIcon({ icon }: { icon: MessyFeature["icon"] }) {
  switch (icon) {
    case "users":
      return <Users aria-hidden="true" />;
    case "calendar-days":
      return <CalendarDays aria-hidden="true" />;
    case "cooking-pot":
      return <CookingPot aria-hidden="true" />;
    case "bike":
      return <Bike aria-hidden="true" />;
    case "receipt-text":
      return <ReceiptText aria-hidden="true" />;
    case "globe":
      return <Globe aria-hidden="true" />;
  }
}

export default function MessManagerPage() {
  const dashboardScreen = MESSY_SCREEN_CHOICES[0];
  const customersScreen = MESSY_SCREEN_CHOICES[1];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MESSY_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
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
    url: MESSY_SEO.canonicalUrl,
    downloadUrl: [MESSY_APP_LINKS.android, MESSY_APP_LINKS.ios],
    description: MESSY_SEO.description,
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
        name: "Mess Manager App",
        item: MESSY_SEO.canonicalUrl,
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

      <main className={styles.manager}>
        {/* A. HERO */}
        <section className={styles.hero}>
          <div className={`${styles.wrap} ${styles.split}`}>
            <div className={styles.copy}>
              <div className={styles.brand}>
                <Image
                  src="/mess-manager/chef.webp"
                  alt=""
                  width={135}
                  height={153}
                  className={styles.chef}
                />
                <span>Messy</span>
              </div>

              <h1>
                A <em className={styles.highlight}>mess manager</em>{" "}
                <br />
                for busy kitchens.
              </h1>

              <p>{MESSY_COPY.hero.body}</p>

              <div className={styles.links}>
                <a className={`${styles.btn} ${styles.dark}`} href="#download">
                  <span>Try Messy free</span>
                  <ArrowDown aria-hidden="true" />
                </a>
                <a className={styles.textlink} href="#how-it-works">
                  <span>See how it works</span>
                  <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={styles.figure}>
              <div className={styles.art}>
                <div className={styles.orbit} aria-hidden="true" />
                <div
                  className={`${styles.orbit} ${styles.orbitEdge}`}
                  aria-hidden="true"
                />
                <div className={styles.burst} aria-hidden="true">
                  <b />
                  <b />
                  <b />
                </div>
                <svg
                  className={styles.star}
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                >
                  <path
                    d="M32 5v54M5 32h54M13 13l38 38M13 51l38-38"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>

                <div className={styles.duo}>
                  <Image
                    src={customersScreen.src}
                    alt=""
                    width={customersScreen.width}
                    height={customersScreen.height}
                    sizes="(max-width: 820px) 38vw, 19vw"
                    loading="eager"
                    aria-hidden="true"
                    className={styles.back}
                  />
                  <Image
                    src={dashboardScreen.src}
                    alt={dashboardScreen.alt}
                    width={dashboardScreen.width}
                    height={dashboardScreen.height}
                    sizes="(max-width: 820px) 44vw, 22vw"
                    preload
                    className={styles.front}
                  />
                </div>
              </div>
              <small className={styles.sample}>{MESSY_COPY.sampleNote}</small>
            </div>
          </div>
        </section>

        {/* B. INTERACTIVE PRODUCT TOUR */}
        <MessyTour
          variant="manager"
          id="screens"
          className={styles.wrap}
          headerSlot={
            <>
              <h2>{MESSY_COPY.tour.heading}</h2>
              <p>{MESSY_COPY.tour.intro}</p>
            </>
          }
        />

        {/* C. CAPABILITIES & EXAMPLE KITCHEN DAY */}
        <section className={`${styles.wrap} ${styles.block}`} id="features">
          <span id="benefits" className={styles.anchorAlias} aria-hidden="true" />
          <h2 className={styles.featuresHeading}>{MESSY_COPY.featuresTitle}</h2>

          <div className={styles.featuresGrid}>
            {MESSY_FEATURES.map((feat) => (
              <article key={feat.heading}>
                <i className={styles.featureIcon}>
                  <FeatureIcon icon={feat.icon} />
                </i>
                <h3>{feat.heading}</h3>
                <p>{feat.body}</p>
              </article>
            ))}
          </div>

          <aside className={styles.example}>
            <div>
              <small className={styles.exampleLabel}>
                {MESSY_COPY.example.label}
              </small>
              <h3>{MESSY_COPY.example.heading}</h3>
              <p>{MESSY_COPY.example.body}</p>
            </div>
            <strong className={styles.exampleFormula}>
              {MESSY_COPY.example.formula}
            </strong>
          </aside>
        </section>

        {/* D. HOW IT WORKS */}
        <section className={styles.band} id="how-it-works">
          <div className={`${styles.wrap} ${styles.block}`}>
            <h2>How it works</h2>

            <ol className={`${styles.four} ${styles.stepsList}`}>
              {MESSY_STEPS.map((step) => (
                <li key={step.heading}>
                  <h3>{step.heading}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>

            <p className={styles.listCtaNote}>
              Looking to reach diners on MessMeals?{" "}
              <Link href="/mess-manager?list=true" className={styles.listCtaLink}>
                List your mess
              </Link>{" "}
              separately from downloading the app.
            </p>
          </div>
        </section>

        {/* E. LOCATION-SPECIFIC USE CASES */}
        <section
          className={`${styles.wrap} ${styles.block} ${styles.region}`}
          id="local-food-businesses"
        >
          <span
            id="who-it-is-for"
            className={styles.anchorAlias}
            aria-hidden="true"
          />
          <h2>How different kitchens plan their day</h2>
          <p>
            Here’s how mess owners, tiffin services and home kitchens can plan
            for different customers.
          </p>

          <div className={styles.places}>
            {MESSY_REGIONS.map((item) => (
              <article key={item.region}>
                <strong>{item.region}</strong>
                <h3>{item.heading}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* F. FAQ */}
        <section className={`${styles.wrap} ${styles.block} ${styles.faq}`} id="faq">
          <h2>Questions about the mess manager app</h2>

          <div>
            {MESSY_FAQS.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{item.question}</span>
                  <Plus aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* G. DOWNLOAD */}
        <section className={`${styles.wrap} ${styles.end}`} id="download">
          <div className={styles.endInfo}>
            <Image
              src="/mess-manager/chef.webp"
              alt=""
              width={135}
              height={153}
              loading="lazy"
              className={styles.chef}
            />
            <div>
              <h2>Download Messy</h2>
              <p>Try it free. Subscribe when you’re ready.</p>
            </div>
          </div>

          <div className={styles.links}>
            <a
              className={styles.btn}
              href={MESSY_APP_LINKS.android}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Messy on Google Play"
            >
              <Smartphone aria-hidden="true" />
              <span>Google Play</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              className={styles.btn}
              href={MESSY_APP_LINKS.ios}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Messy on the App Store"
            >
              <Smartphone aria-hidden="true" />
              <span>App Store</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Suspense fallback={null}>
        <MessManagerModal />
      </Suspense>
    </>
  );
}
