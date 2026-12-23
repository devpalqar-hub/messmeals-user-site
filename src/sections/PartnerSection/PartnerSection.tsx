import Link from "next/link";
import styles from "./PartnerSection.module.css";
import {
  Smartphone,
  FileText,
  Handshake,
  BarChart2,
  ArrowRight,
  Globe,
} from "lucide-react";
import {
  Store,
  Users,
} from "../../components/ui/SvgIcon/SvgIcon";

const FEATURES = [
  {
    icon: <Users size={18} />,
    title: "Subscriptions & Renewals",
    desc: "Keep customer details, meal plans, and monthly renewals organised in one place.",
  },
  {
    icon: <FileText size={18} />,
    title: "Menus & Kitchen Planning",
    desc: "Plan daily menus and check how many meals to prepare each day.",
  },
  {
    icon: <BarChart2 size={18} />,
    title: "Billing, Dues & Expenses",
    desc: "Record customer payments, track pending dues, and log kitchen expenses.",
  },
  {
    icon: <Handshake size={18} />,
    title: "Delivery Management",
    desc: "Assign daily orders to delivery riders and track completions.",
  },
  {
    icon: <Globe size={18} />,
    title: "Ready-Made Kitchen Website",
    desc: "Share your own kitchen page with menus, plans, and custom domain support.",
  },
  {
    icon: <Store size={18} />,
    title: "Get Discovered on MessMeals",
    desc: "List your mess on MessMeals so nearby customers can find your meal plans.",
  },
];

export default function PartnerSection() {
  return (
    <section className={styles["partner-section"]}>
      <div className={styles["partner-container"]}>
        {/* LEFT COLUMN */}
        <div className={styles["partner-left"]}>
          <div className={styles["partner-badge"]}>
            <Smartphone size={16} />
            <span>Built for Mess Owners &amp; Tiffin Services</span>
          </div>

          <h2 className={styles["partner-title"]}>
            Meet <span>Messy</span> — Your Mess Management App
          </h2>

          <p className={styles["partner-subtitle"]}>
            Manage meal subscriptions, plan daily menus, track payments and
            organise deliveries with Messy. List your mess on MessMeals to help
            nearby customers discover your business.
          </p>

          <div className={styles["partner-features"]}>
            {FEATURES.map((feature, index) => (
              <div key={index} className={styles["feature-card"]}>
                <div className={styles["feature-icon-wrapper"]}>
                  {feature.icon}
                </div>

                <div className={styles["feature-text"]}>
                  <h3 className={styles["feature-title"]}>
                    {feature.title}
                  </h3>

                  <p className={styles["feature-desc"]}>
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles["partner-cta-area"]}>
            <Link
              href="/mess-manager"
              className={styles["partner-btn"]}
              aria-label="Explore Messy mess management software"
            >
              Explore Messy
              <ArrowRight size={18} />
            </Link>

            <div className={styles["partner-divider"]} />

            <p className={styles["partner-cta-text"]}>
              Built for mess owners, tiffin services and home kitchens in Kerala, Bangalore, the UAE and Qatar.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className={styles["partner-right"]}>
          <div className={styles["circle-bg"]} />

          {/* Decorations */}
          <div className={styles["decoration-sparks"]}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 12L4 4"
                stroke="#55C500"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M22 10L18 2"
                stroke="#55C500"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M30 14L38 8"
                stroke="#55C500"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className={styles["decoration-text-top"]}>
            <span>
              Manage
              <br />
              Menus Easily
            </span>

            <svg
              width="30"
              height="40"
              viewBox="0 0 30 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles["curved-arrow-top"]}
              aria-hidden="true"
            >
              <path
                d="M20 4C24 16 20 28 8 36"
                stroke="#55C500"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M8 36L14 34"
                stroke="#55C500"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M8 36L10 28"
                stroke="#55C500"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <img
            src="/messappmock.png"
            alt="Mobile app mockup showing a mess revenue overview and weekly menu editor"
            className={styles["mockup-image"]}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
