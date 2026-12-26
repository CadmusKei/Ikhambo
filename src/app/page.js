import Homebar from "./components/homebar";
import Listings from "./components/listings"; 
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-white">
      <Homebar/>
      <Listings/>
      <Footer/>
    </div>
  );
}
