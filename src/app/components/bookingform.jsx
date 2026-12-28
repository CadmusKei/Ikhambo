"use client";

import TextInnput from "@/app/components/textinput";
import { useState } from "react";

export default function BookingForm() {
    const [name, setName] = useState("");

    return (
        <div className="flex w-[50%] h-full items-center justify-center px-10">
          <div className="flex flex-col flex-1 h-[90%] rounded-4xl bg-neutral-100 items-center justify-center shadow-2xl gap-10">

            <div className="flex flex-col justifycenter w-[90%] py-10 
            inset-shadow-sm inset-shadow-neutral-400 bg-neutral-100  rounded-2xl px-10 gap-1"> 

              <TextInnput id="name" name="Name" placeholder={"Enter your name"} value={name} 
              onChange={(e) => setName(e.target.value)}/>
              <TextInnput id="surname" name="Surname" placeholder={"Enter your surname"}/>
              <TextInnput id="number" name="Phone Number" placeholder={"Enter your number"}/>
 
            </div>

            <button className="w-[30%] h-15 bg-neutral-800 text-white rounded-2xl 
            font-bold shadow-2xl hover:shadow-2xs duration-100 text-xl" onClick={() => console.log(name)}>Book</button>

          </div>
        </div>
    );
}