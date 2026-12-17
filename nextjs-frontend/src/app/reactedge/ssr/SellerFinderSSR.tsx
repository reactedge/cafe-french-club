type Listing = {
  collapsedListingLabel: string;
  sellers: { id: string; name: string; category: string; description: string; website?: string }[];
};

export default function SellerFinderSSR({ data }: { data: Listing }) {
  const { sellers, collapsedListingLabel } = data;
  return (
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
}
