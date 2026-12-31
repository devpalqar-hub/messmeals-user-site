"use client";

import styles from "./MessListingRow.module.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { // Star, // commented out — new API does not return ratings
  ArrowRight, Check, Star as StarIcon, Sparkles, type LucideIcon, LucideArrowRight
} from "lucide-react";
import { MapPin, ShieldCheck, Users } from "../SvgIcon/SvgIcon";
import { getAllMess, type MessListFilters } from "../../../services/messApi";
import type { MessListing } from "../../../types/mess";
import { getCurrencyPrefix } from "../../../lib/currency";
import { formatSubscribers } from "../../../utils/subscribers";

export type RowBadgeType = "featured" | "verified" | "top-rated" | "affordable" | "popular" | "new";

type MessListingRowProps = {
  title: string;
  icon?: LucideIcon | ((props: { size?: number | string }) => React.ReactElement);
  subtitle: string;
  badgeType?: RowBadgeType;
  limit?: number;
  sectionClassName?: string;
  apiFilter?: MessListFilters;
};

/* ---------------- IMAGE COMPONENT ---------------- */
function MessImage({ src, alt }: { src?: string | null; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src || "/MessMealsfallback.png");

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => setImgSrc("/MessMealsfallback.png")}
    />
  );
}

/* ---------------- CORNER BADGE ---------------- */
function CornerBadge({ type, status }: { type: RowBadgeType; status: MessListing["status"] }) {
  if (type === "featured" && status.isFeatured) {
    return (
      <span className={`${styles.badge} ${styles["badge-popular"]}`}>
        <StarIcon size={12} fill="currentColor" /> Featured
      </span>
    );
  }
  if (type === "verified" && status.isVerified) {
    return (
      <span className={`${styles.badge} ${styles["badge-verified"]}`}>
        <span className={styles["badge-icon"]}>
          <Check size={11} />
        </span>
        Verified
      </span>
    );
  }
  if (status.isVerified) {
    return (
      <span className={`${styles.badge} ${styles["badge-verified"]}`}>
        <span className={styles["badge-icon"]}>
          <ShieldCheck size={11} />
        </span>
        Verified
      </span>
    );
  }
  return null;
}

/* ---------------- COMPONENT ---------------- */
export default function MessListingRow({
  title,
  icon: Icon,
  subtitle,
  badgeType = "featured",
  limit = 8,
  sectionClassName = "",
  apiFilter = {},
  initialData,
}: MessListingRowProps & { initialData?: MessListing[] }) {
  const router = useRouter();

  const [messList, setMessList] = useState<MessListing[]>(initialData || []);
  const [loading, setLoading] = useState(!initialData);

  useEffect(() => {
    if (!initialData) {
      fetchMess();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMess = async () => {
    if (!messList.length) setLoading(true);
    try {
      const res = await getAllMess(1, limit, apiFilter);
      setMessList(Array.isArray(res) ? res : res?.data ?? []);
    } catch (err) {
      console.error("Failed to fetch mess listings", err);
      setMessList([]);
    } finally {
      setLoading(false);
    }
  };

  if (!loading && messList.length === 0) return null;

  return (
    <section className={`${styles.trending} ${sectionClassName}`}>
      {/* HEADER */}
      <div className={styles["trending-header"]}>
        <div>
          <h2>
            {Icon && (
              <span className={styles["trending-icon"]}>
                <Icon size={22} />
              </span>
            )}
            {title}
          </h2>
          <p>{subtitle}</p>
        </div>

        <button
          className={styles["view-all"]}
          onClick={() => router.push("/mess")}
        >
          View all
          <ArrowRight size={18} className={styles["view-all-icon"]} />
        </button>
      </div>

      {/* SCROLLABLE ROW */}
      {loading ? (
        <p>Loading messes...</p>
      ) : (
        <div className={styles["listing-row"]}>
          {messList.map((mess) => {
            return (
              <article className={styles["listing-card"]} key={mess.id}>
                {/* IMAGE */}
                <div className={styles["image-wrap"]}>
                  <MessImage
                    src={mess.logo || mess.coverImage}
                    alt={mess.messName}
                  />

                  <CornerBadge type={badgeType} status={mess.status} />

                  {mess.totalSubscribers !== undefined && mess.totalSubscribers !== null && (
                    mess.totalSubscribers < 5 ? (
                      <span className={styles["new-badge"]}>
                        <Sparkles size={11} />
                        New
                      </span>
                    ) : (
                      <span className={styles["subscribers-badge"]}>
                        <Users size={12} />
                        {formatSubscribers(mess.totalSubscribers)}
                      </span>
                    )
                  )}
                </div>

                {/* BODY */}
                <div className={styles["card-body"]}>
                  <div className={styles["card-name-block"]}>
                    <div className={styles["card-location"]}>
                      <MapPin size={12} />
                      <span>{mess.address.address || mess.address.location || "Location not set"}</span>
                    </div>
                    <h3 className={styles["card-title"]}>{mess.messName}</h3>
                  </div>

                  {/* Star ratings commented out — new API does not return ratings/reviews */}
                  {/* <div className={styles["rating-row"]}>
                    <div className={styles.rating}>
                      <Star size={13} fill="currentColor" /> 4.5
                      <span className={styles["rating-divider"]}>|</span>
                      <span className={styles["review-count"]}>
                        {mess.Testimonials?.length ?? 0} Reviews
                      </span>
                    </div>
                  </div> */}

                  <div className={styles["card-divider"]} />

                  <div className={styles["card-footer"]}>
                    <div className={styles["price-info"]}>
                      <small>STARTING FROM</small>
                      <strong>
                        {mess.startingPlanPrice != null
                          ? <>{getCurrencyPrefix(mess.currency)}{mess.startingPlanPrice}<span>/{(mess.startingPlanType || "month").toLowerCase()}</span></>
                          : <span className={styles["price-na"]}>Contact for price</span>
                        }
                      </strong>
                    </div>

                    <Link
                      className={styles["menu-btn"]}
                      href={`/mess/${mess.slug}`}
                    >
                      View Details
                      <LucideArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
