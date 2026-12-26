

export default function Dropdown({custom, children}) {
    return (
        <button className="flex flex-1 h-[90%] items-center p-4 rounded-full bg-neutral-300 hover:bg-neutral-200
        duration-300 inset-shadow-sm inset-shadow-neutral-600 text-neutral-500 hover:text-neutral-400
            ">
            {children}
        </button>
    );
}