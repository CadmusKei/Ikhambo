
import { listings } from "@/app/data/listings"

export default async function BookPage({ params }) { // params gets the url
  const { id } = await params;
  const item = listings.find((listing) => String(listing.id) === id);

  return (
    <div className="flex justify-center flex-col w-full flex-1 items-center bg-neutral-300">
      <div className="flex w-[90%] h-[48rem] bg-neutral-100 rounded-4xl shadow-2xl 
      overflow-hidden">

        <img src={item.image} className="object-cover w-[35%]"></img>

        <div className="flex w-[30%] h-full justify-center flex-col p-10 gap-4"> 
          <h className="text-2xl font-bold text-neutral-500" >{item.tag}</h>
          <h className="text-3xl font-bold" >{item.title}</h>
          <p className="text-xl font-bold" >{item.details}</p>
          <p className="text-xl" >{item.description}</p>
        </div>

        <div className="flex w-[50%] h-full items-center justify-center">

        </div>


      </div>
    </div>
  );
}
