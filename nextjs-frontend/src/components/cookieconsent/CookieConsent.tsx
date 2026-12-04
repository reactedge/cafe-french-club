"use client";

import { useEffect, useState } from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import "./CookieConsent.css";

type Consent = "accepted" | "rejected";

export default function CookieConsent() {
    const [consent, setConsent] = useState<Consent | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("analytics-consent");

        if (saved === "accepted" || saved === "rejected") {
            setConsent(saved);
        }

        setReady(true);
    }, []);

    function updateConsent(value: Consent) {
        localStorage.setItem("analytics-consent", value);
        setConsent(value);
    }

    if (!ready) return null;

    if (consent === "accepted") {
        return <GoogleTagManager gtmId="GTM-NVXLL2XD" />;
    }

    if (consent === "rejected") return null;

    return (
        <aside
            className="cookie-consent"
            aria-labelledby="cookie-consent-title"
        >
            <h2 id="cookie-consent-title">
                Your privacy matters
            </h2>

            <p>
                We use optional analytics cookies to understand
                how visitors use our website and improve your
                experience.
            </p>

            <div className="cookie-consent-actions">
                <button
                    type="button"
                    className="cookie-consent-reject"
                    onClick={() => updateConsent("rejected")}
                >
                    Reject analytics
                </button>

                <button
                    type="button"
                    className="cookie-consent-accept"
                    onClick={() => updateConsent("accepted")}
                >
                    Accept analytics
                </button>
            </div>
        </aside>
    );
}