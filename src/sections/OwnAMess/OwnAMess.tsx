"use client";

import styles from "./OwnAMess.module.css";
import { Store } from "../../components/ui/SvgIcon/SvgIcon";
import { MESSY_APP_LINKS } from "../../constants/messyAppLinks";

export default function OwnAMess() {
  return (
    <section className={styles["own-a-mess"]}>
      <div className={styles["oam-inner"]}>
        <div className={styles["oam-icon"]}>
          <Store size={30} />
        </div>

        <div className={styles["oam-text"]}>
          <h2>Own a mess or tiffin service?</h2>
          <p>List your kitchen on MessMeals to reach nearby customers, and manage daily subscriptions, menus, and deliveries with Messy.</p>
        </div>

        <div className={styles["store-btns"]}>
          <a href={MESSY_APP_LINKS.android} target="_blank" rel="noopener noreferrer" className={styles["store-btn"]} aria-label="Download Messy on Google Play">
            <img src="/Playstore.svg" alt="Google Play" className={styles["store-btn-icon"]} />
            <div className={styles["store-btn-text"]}>
              <span className={styles["store-btn-label"]}>GET IT ON</span>
              <span className={styles["store-btn-name"]}>Google Play</span>
            </div>
          </a>
          <a href={MESSY_APP_LINKS.ios} target="_blank" rel="noopener noreferrer" className={styles["store-btn"]} aria-label="Download Messy on the App Store">
            <img src="/Apple.svg" alt="App Store" className={`${styles["store-btn-icon"]} ${styles["store-btn-icon--invert"]}`} />
            <div className={styles["store-btn-text"]}>
              <span className={styles["store-btn-label"]}>Download on the</span>
              <span className={styles["store-btn-name"]}>App Store</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
