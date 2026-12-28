"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, CalendarDays, CookingPot, Wallet } from "lucide-react";
import { MESSY_SCREEN_CHOICES, type MessyScreenChoice } from "../../data/messyAppData";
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
    case "cooking-pot":
      return <CookingPot className={styles.choiceIcon} aria-hidden="true" />;
    case "calendar-days":
      return <CalendarDays className={styles.choiceIcon} aria-hidden="true" />;
    case "wallet":
      return <Wallet className={styles.choiceIcon} aria-hidden="true" />;
  }
}

export default function MessyTour({
  variant,
  id,
  className = "",
  headerSlot,
  footerSlot,
}: MessyTourProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeChoice = MESSY_SCREEN_CHOICES[activeIndex];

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
          {MESSY_SCREEN_CHOICES.map((choice, idx) => (
            <button
              key={choice.key}
              type="button"
              className={styles.choiceBtn}
              aria-pressed={activeIndex === idx}
              onClick={() => setActiveIndex(idx)}
            >
              <ScreenIcon icon={choice.icon} />
              <span>{choice.label}</span>
              <ArrowRight className={styles.choiceArrow} aria-hidden="true" />
            </button>
          ))}
        </div>

        {footerSlot}
      </div>

      <div className={styles.demo}>
        <div className={styles.display}>
          {MESSY_SCREEN_CHOICES.map((choice, idx) => (
            <div
              key={choice.key}
              data-view={idx}
              className={styles.viewFrame}
              hidden={activeIndex !== idx}
            >
              <Image
                src={choice.image}
                alt={choice.alt}
                width={646}
                height={1327}
                loading="eager"
                sizes={
                  idx === 1
                    ? "(max-width: 820px) 74vw, 36vw"
                    : idx === 2
                      ? "(max-width: 820px) 52vw, 25vw"
                      : "(max-width: 820px) 44vw, 21vw"
                }
                className={styles.viewImg}
              />
            </div>
          ))}
        </div>

        <p className={styles.caption} aria-live="polite">
          {activeChoice.caption}
        </p>

        <div className={styles.srOnly}>
          {MESSY_SCREEN_CHOICES.map((choice) => (
            <p key={choice.key}>
              {choice.label}: {choice.caption}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
