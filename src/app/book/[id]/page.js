
import { listings } from "@/app/data/listings"
import BookingInfo from "@/app/components/bookinginfo";
import BookingForm from "@/app/components/bookingform";


export default async function BookPage({ params }) { // params gets the url
  const { id } = await params;
  const item = listings.find((listing) => String(listing.id) === id);

  return (
    <div className="flex justify-center flex-col w-full flex-1 items-center bg-neutral-300">
      <div className="flex w-[90%] h-[48rem] rounded-4xl shadow-2xl 
      overflow-hidden bg-neutral-200 p-10">

        <img src={item.image} className="object-cover w-[30%] rounded-l-4xl shadow-2xl"></img>

        <BookingInfo item={item}/>

        <BookingForm item={item}/>
        

      </div>
    </div>
  );
}
