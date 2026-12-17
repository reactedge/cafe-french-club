"use client";

import { Widget } from "@reactedge/sellerfinder";
import contract from "../../../reactedge/frenchtutor/contracts/sellerfinder/default.json";
import WidgetHost from "./common/WidgetHost";

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
const { sellers, collapsedListingLabel } = contract.data;

export default function SellerFinder() {
  const listing = (
    <section className="reactedge-sellerfinder" aria-label="French tutors">
      <details className="sellerListing">
        <summary className="cursor-pointer font-semibold">
          {collapsedListingLabel} ({sellers.length})
        </summary>
        <ul className="sellerResults divide-y">
          {sellers.map(({ id, name, category, description, website }) => (
            <li key={id} className="sellerCard space-y-2 py-4">
              <h4 className="font-semibold"><a href={website} className="underline">{name}</a></h4>
              <p>{category}</p>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );

  if (!apiKey) return listing;

  return (
    <WidgetHost
      readySelector=".sellerSearchForm"
      mount={(container) => Widget({
        container,
        contract,
        runtime: { integrations: { googleMaps: { apiKey } } },
      })}
    >
      {listing}
    </WidgetHost>
  );
}
