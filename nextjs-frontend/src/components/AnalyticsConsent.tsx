"use client";

import { CookieConsent } from "@reactedge/cookie-consent";

let accepted = false;

export function hasAnalyticsConsent() {
  return accepted;
}

function updateConsent(choice: "accepted" | "rejected") {
  const previouslyAccepted = accepted;
  accepted = choice === "accepted";
  // A mounted game has a fixed API URL. Discard it and any running tags on withdrawal.
  if (previouslyAccepted && !accepted) window.location.reload();
}

export default function AnalyticsConsent() {
  return (
    <CookieConsent
      gtmId={process.env.NEXT_PUBLIC_GTM_ID}
      storageKey={process.env.NEXT_PUBLIC_GTM_COOKIE?.trim() || "cafe-french-club:analytics-consent"}
      privacyPolicyUrl="/privacy#privacy-cookies"
      onConsentChange={updateConsent}
    />
  );
}
