"use client";
import React, { useState } from "react";
import NavigationBar from "./navigationBar";

interface DashboardShellProps {
  initialOpen?: boolean;
}

function DashboardShell({ initialOpen = true }: DashboardShellProps) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  function handleToggle() {
    setIsOpen((prev) => !prev);
  }

  return (
    <div className={` bg-[#6155F508] flex`}>
      <NavigationBar
        width={isOpen ? "267px" : "45px"}
        adminWidth={isOpen ? "161px" : "45px"}
      />
      <div
        className={`${
          isOpen ? "w-[1700px]" : "w-[1924px]"
        } h-15 border-[0.5px] border-[#6155F580] bg-[#FFFFFF66] flex items-center gap-4 px-5`}
      >
        <button onClick={handleToggle}>
          <img
            src={
              isOpen
                ? "/navigation bar open.png"
                : "/navigation bar closed.png"
            }
            className="w-9 h-9 shrink-0"
            alt="Toggle Menu"
          />
        </button>

        <div className="w-183 h-12 bg-[#FFFFFF] border border-[#000000]/18 flex items-center rounded-[15px] px-3 gap-2">
          <img className="w-5 h-5" src="/Search.png" alt="search" />
          <input
            className="w-full bg-transparent outline-none text-[14px] text-[#050135]"
            type="text"
            placeholder="Search Products"
          />
        </div>
      </div>
    </div>
  );
}

export default DashboardShell;
