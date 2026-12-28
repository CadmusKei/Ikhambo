"use client";

import TextInnput from "@/app/components/textinput";
import { useState } from "react";

export default function BookingForm({ item }) {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [number, setNumber] = useState("");
    const [status, setStatus] = useState("");

    function handleSubmit(e) {
        e.preventDefault();         // Prevents the page from reloading
        console.log(name, surname, number);
        setStatus("pending")
    }

    return (
        <div className="flex w-[50%] h-full items-center justify-center px-10">
          <form onSubmit={handleSubmit} className="flex flex-col flex-1 h-[90%] rounded-4xl bg-neutral-100 items-center justify-center shadow-2xl gap-10">

            <div className="flex flex-col justifycenter w-[90%] py-10 
            inset-shadow-sm inset-shadow-neutral-400 bg-neutral-100  rounded-2xl px-10 gap-1"> 

              <TextInnput id="name" name="Name" placeholder={"Enter your name"} value={name} 
              onChange={(e) => setName(e.target.value)}/>
              <TextInnput id="surname" name="Surname" placeholder={"Enter your surname"} value={surname}
              onChange={(e) => setSurname(e.target.value)}/>
              <TextInnput id="number" name="Phone Number" placeholder={"Enter your number"} value={number}
              onChange={(e) => setNumber(e.target.value)}/>
 
            </div>

            <button className="w-[30%] h-15 bg-neutral-800 text-white rounded-2xl 
            font-bold shadow-xl hover:shadow-2xs duration-100 text-xl" type="submit">Book</button>
            {status === "pending" && <p className="text-green-400 font-bold text-2xl" >Booking pending; waiting for the host.</p>}

          </form>
        </div>
    );
}