"use client";

import { useRef } from "react";
import { Widget } from "@reactedge/contactus";
import contact from "../../../reactedge/frenchtutor/contracts/contactus/default.json";
import tutor from "../../../reactedge/frenchtutor/contracts/contactus/becometutor.json";

const contracts = { contact, tutor };
const siteKey = process.env.NEXT_PUBLIC_CLOUDFLARE_KEY ?? "";

export default function ContactUs({ variant = "contact" }: { variant?: keyof typeof contracts }) {
  const mounted = useRef<HTMLDivElement | null>(null);

  function mount(container: HTMLDivElement | null) {
    if (!container || mounted.current === container) return;
    mounted.current = container;
    Widget({
      container,
      contract: contracts[variant],
      runtime: { integrations: { cloudflare: { siteKey } } },
    });
  }

  return (
    <div key={variant}>
      <div ref={mount} />
      {siteKey && <div id="contactus-turnstile" />}
    </div>
  );
}
