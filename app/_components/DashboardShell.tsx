"use client";

import React, { useState } from "react";
import NavigationBar from "./navigationBar";
import Description from "./Description";
import Button from "./button";
import InnerFrame from "./InnerFrame";

interface DashboardShellProps {
  initialOpen?: boolean;
  title: string;
  instruction: string;
  children: React.ReactNode; // Any page content (tables, charts, forms)
  buttonText?: string;       // Optional: if omitted, no button renders
  onButtonClick?: () => void;
}

function DashboardShell({
   initialOpen = true,
   title,
   instruction,
   children,
   buttonText,
   onButtonClick, 
  }: DashboardShellProps) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  function handleToggle() {
    setIsOpen((prev) => !prev);
  }

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[#6155F508]">
      {/* Side Navigation */}
      <NavigationBar
        width={isOpen ? "267px" : "45px"}
        adminWidth={isOpen ? "161px" : "45px"}
      />

      {/* Right Column: Automatically fills remaining width */}
      <div className="flex flex-1 flex-col">
        {/* Header: w-full stretches cleanly to the right edge */}
        <div className="flex h-15 w-full items-center gap-4 border-[0.5px] border-[#6155F580] bg-[#FFFFFF66] px-5">
          <button className="flex cursor-pointer items-center justify-center bg-transparent h-12 w-12 rounded-[25px] hover:bg-[#cfd0d2]" type="button" onClick={handleToggle}>
            <img
              src={
                isOpen
                  ? "/navigation bar open.png"
                  : "/navigation bar closed.png"
              }
              className="h-9 w-9 shrink-0"
              alt="Toggle Menu"
            />
          </button>

          {/* Search bar */}
          <div className="flex h-12 w-full max-w-183 items-center gap-2 rounded-[15px] border border-[#000000]/18 bg-[#FFFFFF] px-3">
            <img className="h-5 w-5" src="/Search.png" alt="search" />
            <input
              className="w-full bg-transparent text-[14px] text-[#050135] outline-none"
              type="text"
              placeholder="Search Products"
            />
          </div>
        </div>

        {/* InnerFrame */}
                <InnerFrame>
          {/* Top group: Title + Table stay together */}
          <div className="flex flex-col gap-6">
            <Description Main={title} Instruction={instruction} />
            <div>{children}</div>
          </div>

          {/* Bottom group: Button stays at the bottom-right */}
          {buttonText && (
            <div className="mt-6 flex justify-end">
              <Button
                type="submit"
                width="w-[300px]"
                backgroundColor="bg-[#6155F5]"
                borderColour="border-[#6155F5]"
                text={buttonText}
                onClick={onButtonClick}
              />
            </div>
          )}
        </InnerFrame>

      </div>
    </div>
  );
}

export default DashboardShell;
