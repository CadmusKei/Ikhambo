
import Dropdown from "./dropdown";

export default function Searchbar({custom, children}) {
    return (
        <div className="flex items-center z-50 flex-row p-1 pl-2 pr-2 gap-2 w-[50%] xl:h-20 md:h-15 rounded-full 
        bg-white shadow-2xl"> 
            <Dropdown>Experiences</Dropdown>
            <Dropdown>Places</Dropdown>
            <Dropdown>When</Dropdown>
        </div>
    );
}