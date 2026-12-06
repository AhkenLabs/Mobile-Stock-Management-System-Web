"use client"
import React from "react";
import { useState } from "react";
import Logout from "./logout"

interface AdminButtonProps {
    text?: string;
    image: string;
    width?: '45px' | '161px'; //Navigation bar open(admin button width will be 161px) | closed(45px)
    initialOpen?: boolean; //log out pop-up
}

function AdminButton({ text = "Admin", width = "45px",initialOpen = false,image }: AdminButtonProps){
  const [isOpen,setOpen] = useState(initialOpen) //log out pop-up
  const isExpanded=width=='161px'; //Navigation bar open(admin button width will be 161px)

  return (
     <div 
     className={`${isExpanded ? "w-40.25 px-4 justify-start gap-3" : "w-11.25 justify-center px-2.5 py-1.25"}
        h-9 flex items-center 
`}
        aria-label={text || "Navigation"}>
        <img 
        src={image} alt=""
        className="w-5 h-5 rounded-[25px] hover:bg-[#cfd0d2]"/>
        
        {isExpanded && text &&(
            <p className="font-medium text-[16px] leading-none tracking-normal text-[#050135BD] truncate">{text}</p>
)}
{/* log out button opening button  */}
<button
  onClick={() => setOpen((prev) => !prev)}
  type="button"
  className="w-6.5 h-6 top-1.75 left-30.25 opacity-100 shadow-[0px_1px_0px_0px_#00000040] flex items-center justify-center cursor-pointer"
>
  <img src="/drpDwn.png" alt="Dropdown" />
</button>

{isOpen && (<Logout role="Admin" email="admin@gmail.com"/>)}

        </div>
  );
}

export default AdminButton;