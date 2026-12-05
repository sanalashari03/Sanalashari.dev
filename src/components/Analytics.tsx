import Script from "next/script";

/**
 * Google Analytics 4.
 * Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) in .env.local and in Vercel.
 * With no ID set, nothing is loaded.
 *
 * GA4 "Enhanced measurement" (on by default in GA4) already records page views,
 * scrolls, outbound clicks (Upwork, live demos, GitHub) and file downloads (CV).
 * The contact form additionally sends a `generate_lead` event — mark it as a
 * Key event in GA4 → Admin → Events to see how many inquiries the site brings in.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics() {
  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

/** Fire a GA4 event from client components; silently does nothing if GA isn't loaded. */
export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", name, params);
}
