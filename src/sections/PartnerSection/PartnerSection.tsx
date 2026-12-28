import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MessyTour from "../../components/messy/MessyTour";
import styles from "./PartnerSection.module.css";

export default function PartnerSection() {
  return (
    <div className={styles.manager} id="homepage-messy">
      <MessyTour
        variant="homepage"
        id="home-intro"
        headerSlot={
          <>
            <div className={styles.brand}>
              <Image
                src="/mess-manager/chef.webp"
                alt=""
                width={135}
                height={153}
                loading="lazy"
                className={styles.chef}
              />
              <span>Messy</span>
            </div>

            <h2>
              One <em className={styles.highlight}>mess manager</em> for your daily
              routine.
            </h2>

            <p>
              Plan meals, track subscriptions and follow up on payments from
              your phone. Try Messy free.
            </p>
          </>
        }
        footerSlot={
          <>
            <Link
              href="/mess-manager"
              className={styles.ctaBtn}
              aria-label="Explore the app — Messy mess manager"
            >
              <span>Explore the app</span>
              <ArrowRight aria-hidden="true" />
            </Link>

            <p className={styles.local}>
              <Link
                href="/mess-manager#local-food-businesses"
                className={styles.localLink}
              >
                See examples for Dubai and the wider UAE, Qatar, Kerala and
                Bangalore.
              </Link>
            </p>
          </>
        }
      />
    </div>
  );
}
