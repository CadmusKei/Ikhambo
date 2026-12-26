import Title from "./title";
import Searchbar from "./seachbar";

export default function Homebar() {
    return (
        <div className="flex flex-col items-center justify-center
         p-1 w-full xl:h-132 bg-neutral-800 shadow-2xl gap-15
         text-white">
            <Title>Ikhambo</Title>
            <p className="text-3xl" >Have true authentic experiences in South Africa</p>
            <Searchbar></Searchbar>
        </div>
    );
}