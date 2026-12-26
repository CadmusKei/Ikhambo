import Item from "./Item";

export default function Listings() {
  return (
    <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-10 p-4 md:p-10 xl:px-60 bg-white">
      <Item image="/images/hike-cpt.jpg" tag="Walk" title="Misty mountain trail" place="Cape Town" details="2 hrs · R150 · with Sipho" />
      <Item image="/images/ndebebele-hut.jpg" tag="Culture" title="Painted homestead visit" place="Limpopo" details="1 hr · R100 · with Nomsa" />
      <Item image="/images/workshop.jpg" tag="Workshop" title="Wood carving session" place="KwaZulu-Natal" details="3 hrs · R250 · with Bongani" />
      <Item image="/images/kzn-guide.jpg" tag="Walk" title="Green valley walk" place="KwaZulu-Natal" details="4 hrs · R200 · with Zanele" />
      <Item image="/images/hike.jpg" tag="Walk" title="Guided hillside hike" place="Eastern Cape" details="3 hrs · R180 · with Lwazi" />
      <Item image="/images/village.jpg" tag="Stay" title="Village homestay" place="Mpumalanga" details="1 night · R350 · with Thandi" />
      <Item image="/images/village-2.jpg" tag="Food" title="Home-cooked lunch" place="Gauteng" details="2 hrs · R120 · with Lerato" />
    </div>
  );
}