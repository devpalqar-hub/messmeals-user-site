"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import {
  Bike,
  CalendarDays,
  ChartLine,
  Contact,
  CookingPot,
  Users,
} from "lucide-react";
import {
  MESSY_COPY,
  MESSY_HOME_SCREEN_KEYS,
  MESSY_SCREEN_CHOICES,
  type MessyScreenChoice,
  type MessyScreenKey,
} from "../../data/messyAppData";
import styles from "./MessyTour.module.css";

interface MessyTourProps {
  variant: "homepage" | "manager";
  id?: string;
  className?: string;
  headerSlot: ReactNode;
  footerSlot?: ReactNode;
}

function ScreenIcon({ icon }: { icon: MessyScreenChoice["icon"] }) {
  switch (icon) {
    case "chart-line":
      return <ChartLine className={styles.choiceIcon} aria-hidden="true" />;
    case "users":
      return <Users className={styles.choiceIcon} aria-hidden="true" />;
    case "cooking-pot":
      return <CookingPot className={styles.choiceIcon} aria-hidden="true" />;
    case "calendar-days":
      return <CalendarDays className={styles.choiceIcon} aria-hidden="true" />;
    case "bike":
      return <Bike className={styles.choiceIcon} aria-hidden="true" />;
    case "contact":
      return <Contact className={styles.choiceIcon} aria-hidden="true" />;
  }
}

function getImageSizes(key: MessyScreenKey): string {
  switch (key) {
    case "prep":
      return "(max-width: 820px) 44vw, 22vw";
    case "dashboard":
      return "(max-width: 820px) 46vw, 23vw";
    case "customers":
    case "deliveries":
      return "(max-width: 820px) 48vw, 24vw";
    case "menus":
    case "riders":
      return "(max-width: 820px) 51vw, 26vw";
  }
}

export default function MessyTour({
  variant,
  id,
  className = "",
  headerSlot,
  footerSlot,
}: MessyTourProps) {
  const screens =
    variant === "homepage"
      ? MESSY_HOME_SCREEN_KEYS.map(
          (key) =>
            MESSY_SCREEN_CHOICES.find((item) => item.key === key) as MessyScreenChoice
        )
      : MESSY_SCREEN_CHOICES;

  const [activeKey, setActiveKey] = useState<MessyScreenKey>(screens[0].key);
  const activeChoice =
    screens.find((item) => item.key === activeKey) ?? screens[0];

  const containerClass = [
    styles.tour,
    variant === "homepage" ? styles.compact : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={containerClass} id={id}>
      <div className={styles.copy}>
        {headerSlot}

        <div className={styles.choices} role="group" aria-label="App screens">
          {screens.map((choice) => (
            <button
              key={choice.key}
              type="button"
              className={styles.choiceBtn}
              aria-pressed={activeKey === choice.key}
              onClick={() => setActiveKey(choice.key)}
            >
              <ScreenIcon icon={choice.icon} />
              <span>{choice.label}</span>
            </button>
          ))}
        </div>

        {footerSlot}
      </div>

      <div className={styles.demo}>
        <div className={styles.display}>
          {screens.map((choice) => (
            <div
              key={choice.key}
              data-screen={choice.key}
              className={styles.viewFrame}
              hidden={activeKey !== choice.key}
            >
              <Image
                src={choice.src}
                alt={choice.alt}
                width={choice.width}
                height={choice.height}
                loading="lazy"
                sizes={getImageSizes(choice.key)}
                className={styles.viewImg}
              />
            </div>
          ))}
        </div>

        <div className={styles.caption}>
          <small className={styles.captionNote}>{MESSY_COPY.sampleNote}</small>
          <p className={styles.captionText} aria-live="polite">
            {activeChoice.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
