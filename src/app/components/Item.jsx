

export default function Item({custom, children}) {
    return (
        <div className="flex flex-col w-full aspect-3/4 rounded-xl bg-neutral-300 shadow-2xl items-center justify-center
        overflow-hidden">
            <div className="flex w-full flex-1"></div>
            <div className="w-full bg-neutral-800 h-[30%] rounded-t-xl"></div>
        </div>
    );  
}