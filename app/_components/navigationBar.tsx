import React from "react";
import NavigationButton from "./naviagationButton";
import AdminButton from "./adminButton";

interface NavigationBarProps {
  width?: '45px' | '267px';
  adminWidth?: '45px' | '161px'
}

function NavigationBar({width ='267px', adminWidth = '161px'}:NavigationBarProps) {
  return (
    <nav className={`${width === '45px' ? 'w-11.25' : 'w-66.75'}
        h-256
        bg-[#ffffff66]
        py-8.25
        px-2.5
        box-content
        border-[0.5px] border-[#6155F580]
      `}>
      <ul className="flex flex-col gap-2.5">
        <li className="flex justify-center"><AdminButton text="Admin" width={adminWidth}/></li>
        <li><NavigationButton
           image="/Dashboard.png"
           text="Dashboard"
           width={width}
           link="./home"
        /></li>
        <li><NavigationButton
           image="/Product.png"
           text="Management"
           width={width}
           link="./management"
        /></li>
        <li>
          <NavigationButton
           image="/Sales.png"
           text="Products"
           width={width}
           link="./products"
        />
        </li>
         
        
      </ul>
    </nav>
  );
}

export default NavigationBar;