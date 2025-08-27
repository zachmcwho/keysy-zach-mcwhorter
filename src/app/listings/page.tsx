import { api } from "~/trpc/server";

export default async function Listings() {
  // const hello = await api.post.hello({ text: "from tRPC" });
    var listings = await api.listings.list();

    return (
        <div className="flex flex-col items-center gap-2">
            <h2 className="text-3xl font-bold">Listings</h2>
            {listings.length > 0 ? (
              <ul>
                {listings.map((listing) => (
                  <li key={listing.id} className="text-lg">
                    {listing.make} {listing.model} ({listing.year}) - ${listing.price.toString()}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No listings available.</p>
            )}
        </div>
    );
}
