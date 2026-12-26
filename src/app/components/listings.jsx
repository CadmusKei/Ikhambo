import Item from "./Item";
import { listings } from "../data/listings";
import Link from "next/link";

export default function Listings() {
  return (
    <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-10 p-4 md:p-10 xl:px-60 bg-white">
        
      {listings.map((listing) => (          // Map out the listings array
        <Link key={listing.id} href={`/book/${listing.id}`}>
          {/* spread feeds al the needed data  */}
          <Item {...listing} />          
        </Link> 
      ))}
    </div>
  );
}