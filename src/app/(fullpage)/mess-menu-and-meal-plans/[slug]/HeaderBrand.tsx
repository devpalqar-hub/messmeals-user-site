"use client";

import { useState } from "react";
import Image from "next/image";
import type { MessDetails } from "../../../../types/mess";

function canOptimize(url: string): boolean {
  try {
    return new URL(url).hostname.endsWith(".amazonaws.com");
  } catch {
    return false;
  }
}

type HeaderBrandProps = {
  mess: Pick<MessDetails, "messName" | "logo">;
  className?: string;
  logoClassName?: string;
  textClassName?: string;
};

/**
 * Renders the mess logo in custom theme headers, falling back to the mess name
 * text when no logo is set or if the logo fails to load.
 */
export default function HeaderBrand({
  mess,
  className,
  logoClassName,
  textClassName,
}: HeaderBrandProps) {
  const logoSrc = mess.logo?.trim() || "";
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showLogo = Boolean(logoSrc && failedSrc !== logoSrc);

  return (
    <a href="#" className={className} title={mess.messName}>
      {showLogo ? (
        canOptimize(logoSrc) ? (
          <Image
            src={logoSrc}
            alt={mess.messName}
            width={160}
            height={44}
            sizes="160px"
            priority
            className={logoClassName}
            onError={() => setFailedSrc(logoSrc)}
          />
        ) : (
          <img
            src={logoSrc}
            alt={mess.messName}
            className={logoClassName}
            decoding="async"
            onError={() => setFailedSrc(logoSrc)}
          />
        )
      ) : (
        <span className={textClassName}>{mess.messName}</span>
      )}
    </a>
  );
}
