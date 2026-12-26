import Title from "./title";
import Searchbar from "./seachbar";

export default function Homebar() {
    return (
        <div className="relative flex flex-col items-center justify-center
         p-1 w-full xl:h-132 bg-linear-to-br from-neutral-800 to-neutral-900 shadow-2xl gap-15 
         text-white">
            <Title>Ikhambo</Title>
            <p className="text-3xl z-50" >Have true authentic experiences in South Africa</p>
            <Searchbar></Searchbar>
        </div>
    );
}