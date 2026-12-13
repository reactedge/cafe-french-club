import { ReactEdgeWidget } from "@reactedge/nextjs-adapter/components";
import { AssetsReader } from "@reactedge/nextjs-adapter/server";

type Seller = { id: string; name: string; category: string };

export default async function SellerFinder() {
  // Both the map and postcode search require Google Maps.
  if (!process.env.NEXT_PUBLIC_GOOGLE_API_KEY?.trim()) {
    const manifest = await new AssetsReader().getWidgetManifest("sellerfinder");
    const { sellers, collapsedListingLabel } = manifest.contract.data;

    return (
      <details>
        <summary className="cursor-pointer font-semibold">
          {collapsedListingLabel} ({sellers.length})
        </summary>
        <ul className="mt-3 grid gap-2">
          {sellers.map(({ id, name, category }: Seller) => (
            <li key={id}>{name} · {category}</li>
          ))}
        </ul>
      </details>
    );
  }

  return <ReactEdgeWidget widgetInstance="sellerfinder" />;
}
