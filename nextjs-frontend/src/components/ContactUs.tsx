"use client";

import { Widget } from "@reactedge/contactus";
import contact from "../../../reactedge/frenchtutor/contracts/contactus/default.json";
import tutor from "../../../reactedge/frenchtutor/contracts/contactus/becometutor.json";
import WidgetHost from "./common/WidgetHost";

const contracts = { contact, tutor };
const siteKey = process.env.NEXT_PUBLIC_CLOUDFLARE_KEY ?? "";

export default function ContactUs({ variant = "contact" }: { variant?: keyof typeof contracts }) {
  const contract = contracts[variant];
  const { title, intro, categories, fields } = contract.data;

  function mount(container: HTMLDivElement) {
    Widget({
      container,
      contract,
      runtime: { integrations: { cloudflare: { siteKey } } },
    });
  }

  return (
    <div key={variant}>
      <WidgetHost mount={mount} readySelector="[data-contact-form]">
        <div className="reactedge-contactus">
          <header className="intro">
            <h2 data-contact-title>{title}</h2>
            <p>{intro}</p>
          </header>
          <form className="contact" data-contact-form>
            <fieldset disabled>
              <label className="contact__field">
                Reason
                <select>
                  <option value="">Select</option>
                  {categories.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>
              {fields.map(({ name, label, type, required }) => (
                <label key={name} className="contact__field">
                  {label}
                  {type === "textarea" ? (
                    <textarea data-contact-field data-field-name={name} required={required} />
                  ) : (
                    <input data-contact-field data-field-name={name} type={type ?? "text"} required={required} />
                  )}
                </label>
              ))}
              <button type="submit" data-contact-submit disabled>Send</button>
            </fieldset>
            <noscript>Enable JavaScript to complete verification and send your message.</noscript>
          </form>
        </div>
      </WidgetHost>
      {siteKey && <div id="contactus-turnstile" />}
    </div>
  );
}
