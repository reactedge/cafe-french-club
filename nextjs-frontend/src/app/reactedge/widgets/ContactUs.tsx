"use client";

import { WidgetComponent as ContactUsSSR } from "@reactedge/contactus/ssr";
import { Widget } from "@reactedge/contactus";
import contact from "../contracts/contactus/default.json";
import tutor from "../contracts/contactus/becometutor.json";
import { contactRuntime } from "../runtime";
import WidgetHost from "@/app/reactedge/WidgetHost";

const contracts = { contact, tutor };
const { siteKey } = contactRuntime.integrations.cloudflare;

export default function ContactUs({ variant = "contact" }: { variant?: keyof typeof contracts }) {
  const contract = contracts[variant];

  return (
    <div key={variant}>
      <WidgetHost
        widget={Widget}
        options={{ contract, runtime: contactRuntime }}
        readySelector="[data-contact-form]"
      >
        <ContactUsSSR contract={contract} />
      </WidgetHost>
      {siteKey && <div id="contactus-turnstile" />}
    </div>
  );
}
