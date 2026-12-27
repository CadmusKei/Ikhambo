
export default function BookingInfo({item}) {
    return (
        <div className="flex w-[30%] h-full justify-center flex-col p-10 gap-4 bg-neutral-800 
        shadow-2xl rounded-r-4xl"> 
          <h className="text-2xl font-bold text-neutral-400" >{item.tag}</h>
          <h className="text-3xl font-bold text-white" >{item.title}</h>
          <p className="text-xl font-bold text-white" >{item.details}</p>
          <p className="text-xl text-white" >{item.description}</p>
        </div>
    );
}