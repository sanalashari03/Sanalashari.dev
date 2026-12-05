"use client";

import { useState } from "react";

export type Brand = {
  name: string;
  /** Logo hosted on the client's own live site. */
  logo?: string;
  /** "mark" = icon only (name shown beside it); "wordmark" = logo already contains the name. */
  kind: "mark" | "wordmark";
  /** Logo sits on its own solid tile, so its corners are rounded. */
  tile?: boolean;
  href?: string;
};

/**
 * Client logo in the hero marquee, shown in its original brand colours. If the logo can't load, the name still shows.
 */
export function BrandLogo({ brand }: { brand: Brand }) {
  const [failed, setFailed] = useState(!brand.logo);
  const showName = failed || brand.kind === "mark";

  const inner = (
    <span className="group flex items-center gap-3 transition-transform duration-300 hover:scale-105">
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={brand.logo}
          alt={`${brand.name} logo`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`${brand.kind === "mark" ? "h-9 w-auto max-w-[64px] object-contain" : "h-9 w-auto max-w-[170px] object-contain"} ${brand.tile ? "rounded-md" : ""}`}
        />
      )}
      {showName && (
        <span className="dm-sans whitespace-nowrap text-xl font-bold tracking-wide text-white/90">{brand.name}</span>
      )}
    </span>
  );

  return brand.href ? (
    <a href={brand.href} target="_blank" rel="noopener noreferrer" aria-label={brand.name} tabIndex={-1}>
      {inner}
    </a>
  ) : (
    inner
  );
}
