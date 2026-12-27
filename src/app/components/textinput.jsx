

export default function TextInnput({name, id, placeholder}) {
    return (
        <div className="flex flex-col gap-2 p-2 w-full flex-">
                <p className="text-xl font-bold" >{name}: </p>
                <input type="text" id={id} name={name} placeholder={placeholder}
                className="bg-neutral-200 inset-shadow-sm inset-shadow-neutral-700 w-70 p-2 rounded-lg"/>
              </div>
    );
}