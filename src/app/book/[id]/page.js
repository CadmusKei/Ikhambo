
import { listings } from "@/app/data/listings"
import BookingInfo from "@/app/components/bookinginfo";
import TextInnput from "@/app/components/textinput";

export default async function BookPage({ params }) { // params gets the url
  const { id } = await params;
  const item = listings.find((listing) => String(listing.id) === id);

  return (
    <div className="flex justify-center flex-col w-full flex-1 items-center bg-neutral-300">
      <div className="flex w-[90%] h-[48rem] rounded-4xl shadow-2xl 
      overflow-hidden bg-neutral-200 p-10">

        <img src={item.image} className="object-cover w-[30%] rounded-l-4xl shadow-2xl"></img>

        <BookingInfo item={item}/>

        <div className="flex w-[50%] h-full items-center justify-center px-10">
          <div className="flex flex-col flex-1 h-[90%] rounded-4xl bg-neutral-100 items-center justify-center shadow-2xl gap-4">

            <div className="flex flex-col justifycenter w-[90%] py-10 
            inset-shadow-sm inset-shadow-neutral-400 bg-neutral-100  rounded-2xl px-10 gap-1"> 

              <TextInnput id="name" name="Name" placeholder={"Enter your name"}/>
              <TextInnput id="surname" name="Surname" placeholder={"Enter your surname"}/>
              <TextInnput id="number" name="Phone Number" placeholder={"Enter your number"}/>
 
            </div>

            <button className="w-[30%] h-15 bg-neutral-800 text-white rounded-2xl 
            font-bold shadow-2xl hover:shadow-2xs duration-100 text-xl">Book</button>

          </div>
        </div>

      </div>
    </div>
  );
}
