import { Troll } from "./popup_window";
import { useState } from "react";

export function Yes_button(){

}

export function No_button(){

}

export function Troll_button(){
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>About this app</button>
      <Troll isOpen={isOpen} onClose={()=> setIsOpen(false)}>t'was foul</Troll>
    </>
  );
}