export default function Item({ image, tag, title, place, details }) {
  return (
    <div className="relative w-full aspect-3/4 overflow-hidden rounded-xl bg-neutral-300 shadow-md
    hover:shadow-2xl hover:shadow-neutral-700 duration-300 hover:rotate-1">

      {image && <img src={image} alt={title} className="w-full h-full object-cover" />}

      <div className="absolute bottom-0 left-0 w-full h-[30%] rounded-t-xl bg-neutral-800 p-3 text-white
      flex flex-col justify-center gap-1 ">
        <p className="text-xs uppercase text-neutral-300">{tag}</p>
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-sm">{place}</p>
        <p className="text-sm">{details}</p>
      </div>
    </div>
  );
}